import fs from "fs";
import path from "path";
import bcrypt from "bcryptjs";
import { createClient } from "@libsql/client";

const globalForDb = globalThis;

function getDatabaseUrl() {
  const url = process.env.DATABASE_URL || "file:data/bytesencrypt.db";
  if (url.startsWith("file:")) {
    const filePath = url.slice(5);
    const dir = path.dirname(
      path.resolve(/*turbopackIgnore: true*/ process.cwd(), filePath)
    );
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  }
  return url;
}

export function getDbClient() {
  if (!globalForDb.__bytesEncryptDb) {
    globalForDb.__bytesEncryptDb = createClient({
      url: getDatabaseUrl(),
      authToken: process.env.DATABASE_AUTH_TOKEN || undefined,
    });
  }
  return globalForDb.__bytesEncryptDb;
}

async function ensureSchema() {
  if (globalForDb.__bytesEncryptSchemaReady) return;

  const client = getDbClient();

  await client.executeMultiple(`
    CREATE TABLE IF NOT EXISTS admins (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      passwordHash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'admin',
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS blogs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      shortDescription TEXT NOT NULL,
      description TEXT NOT NULL,
      contentType TEXT NOT NULL CHECK(contentType IN ('image', 'video', 'iframe')),
      imageUrl TEXT,
      imageAlt TEXT,
      cloudinaryPublicId TEXT,
      videoUrl TEXT,
      iframeUrl TEXT,
      status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft', 'published')),
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_blogs_slug ON blogs(slug);
    CREATE INDEX IF NOT EXISTS idx_blogs_status ON blogs(status);
    CREATE INDEX IF NOT EXISTS idx_blogs_content_type ON blogs(contentType);
    CREATE INDEX IF NOT EXISTS idx_blogs_created_at ON blogs(createdAt);
  `);

  const extraCols = [
    ["seoTitle", "TEXT"],
    ["metaDescription", "TEXT"],
    ["primaryKeyword", "TEXT"],
    ["secondaryKeywords", "TEXT"],
    ["tags", "TEXT"],
  ];
  for (const [col, type] of extraCols) {
    try {
      await client.execute({
        sql: `ALTER TABLE blogs ADD COLUMN ${col} ${type}`,
        args: [],
      });
    } catch {
      // Column already exists
    }
  }

  // Provision or sync initial admin from environment variables (always stored as bcrypt hash)
  const adminUsername = process.env.ADMIN_USERNAME?.trim();
  const adminPasswordHash = process.env.ADMIN_PASSWORD_HASH?.trim();
  const adminPlainPassword = process.env.ADMIN_PASSWORD;
  if (adminUsername && (adminPasswordHash || adminPlainPassword)) {
    const existing = await client.execute({
      sql: "SELECT id, passwordHash FROM admins WHERE username = ? LIMIT 1",
      args: [adminUsername],
    });
    const resolvedHash =
      adminPasswordHash || (await bcrypt.hash(adminPlainPassword, 12));
    const now = new Date().toISOString();

    if (existing.rows.length === 0) {
      await client.execute({
        sql: `INSERT INTO admins (username, passwordHash, role, createdAt, updatedAt)
              VALUES (?, ?, 'admin', ?, ?)`,
        args: [adminUsername, resolvedHash, now, now],
      });
    } else if (
      adminPlainPassword &&
      !(await bcrypt.compare(adminPlainPassword, String(existing.rows[0].passwordHash)))
    ) {
      await client.execute({
        sql: "UPDATE admins SET passwordHash = ?, updatedAt = ? WHERE id = ?",
        args: [resolvedHash, now, Number(existing.rows[0].id)],
      });
    }
  }

  globalForDb.__bytesEncryptSchemaReady = true;
}

export async function getDb() {
  await ensureSchema();
  return getDbClient();
}

function mapBlogRow(row) {
  if (!row) return null;
  return {
    id: Number(row.id),
    title: String(row.title),
    slug: String(row.slug),
    shortDescription: String(row.shortDescription),
    description: String(row.description),
    contentType: String(row.contentType),
    imageUrl: row.imageUrl ? String(row.imageUrl) : null,
    imageAlt: row.imageAlt ? String(row.imageAlt) : null,
    cloudinaryPublicId: row.cloudinaryPublicId
      ? String(row.cloudinaryPublicId)
      : null,
    videoUrl: row.videoUrl ? String(row.videoUrl) : null,
    iframeUrl: row.iframeUrl ? String(row.iframeUrl) : null,
    status: String(row.status),
    seoTitle: row.seoTitle ? String(row.seoTitle) : null,
    metaDescription: row.metaDescription ? String(row.metaDescription) : null,
    primaryKeyword: row.primaryKeyword ? String(row.primaryKeyword) : null,
    secondaryKeywords: row.secondaryKeywords
      ? String(row.secondaryKeywords)
      : null,
    tags: row.tags ? String(row.tags) : null,
    createdAt: String(row.createdAt),
    updatedAt: String(row.updatedAt),
  };
}

export async function findAdminByUsername(username) {
  const db = await getDb();
  const res = await db.execute({
    sql: "SELECT id, username, passwordHash, role, createdAt, updatedAt FROM admins WHERE username = ? LIMIT 1",
    args: [username],
  });
  return res.rows[0] || null;
}

export async function findAdminById(id) {
  const db = await getDb();
  const res = await db.execute({
    sql: "SELECT id, username, role, createdAt, updatedAt FROM admins WHERE id = ? LIMIT 1",
    args: [Number(id)],
  });
  return res.rows[0] || null;
}

export async function listAdminBlogs({
  search = "",
  contentType = "all",
  status = "all",
  page = 1,
  limit = 10,
} = {}) {
  const db = await getDb();

  const conditions = [];
  const args = [];

  if (search && search.trim()) {
    conditions.push("LOWER(title) LIKE ?");
    args.push(`%${search.trim().toLowerCase()}%`);
  }

  if (contentType && contentType !== "all") {
    conditions.push("contentType = ?");
    args.push(contentType);
  }

  if (status && status !== "all") {
    conditions.push("status = ?");
    args.push(status);
  }

  const whereClause =
    conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

  const safeLimit = Math.min(Math.max(Number(limit) || 10, 1), 50);
  const safePage = Math.max(Number(page) || 1, 1);
  const offset = (safePage - 1) * safeLimit;

  const countRes = await db.execute({
    sql: `SELECT COUNT(*) AS count FROM blogs ${whereClause}`,
    args,
  });
  const totalFiltered = Number(countRes.rows[0]?.count || 0);

  const listRes = await db.execute({
    sql: `SELECT * FROM blogs ${whereClause} ORDER BY datetime(createdAt) DESC, id DESC LIMIT ? OFFSET ?`,
    args: [...args, safeLimit, offset],
  });

  const statsRes = await db.execute({
    sql: `
      SELECT
        COUNT(*) AS totalBlogs,
        SUM(CASE WHEN contentType = 'image' THEN 1 ELSE 0 END) AS imagePosts,
        SUM(CASE WHEN contentType = 'video' THEN 1 ELSE 0 END) AS videoPosts,
        SUM(CASE WHEN contentType = 'iframe' THEN 1 ELSE 0 END) AS iframePosts,
        SUM(CASE WHEN status = 'published' THEN 1 ELSE 0 END) AS publishedPosts,
        SUM(CASE WHEN status = 'draft' THEN 1 ELSE 0 END) AS draftPosts
      FROM blogs
    `,
    args: [],
  });

  const s = statsRes.rows[0] || {};

  return {
    blogs: listRes.rows.map(mapBlogRow),
    pagination: {
      page: safePage,
      limit: safeLimit,
      total: totalFiltered,
      totalPages: Math.max(1, Math.ceil(totalFiltered / safeLimit)),
    },
    stats: {
      totalBlogs: Number(s.totalBlogs || 0),
      imagePosts: Number(s.imagePosts || 0),
      videoPosts: Number(s.videoPosts || 0),
      iframePosts: Number(s.iframePosts || 0),
      publishedPosts: Number(s.publishedPosts || 0),
      draftPosts: Number(s.draftPosts || 0),
    },
  };
}

export async function listPublishedBlogs({ page = 1, limit = 12 } = {}) {
  const db = await getDb();
  const safeLimit = Math.min(Math.max(Number(limit) || 12, 1), 50);
  const safePage = Math.max(Number(page) || 1, 1);
  const offset = (safePage - 1) * safeLimit;

  const countRes = await db.execute({
    sql: "SELECT COUNT(*) AS count FROM blogs WHERE status = 'published'",
    args: [],
  });
  const total = Number(countRes.rows[0]?.count || 0);

  const listRes = await db.execute({
    sql: `SELECT * FROM blogs WHERE status = 'published' ORDER BY datetime(createdAt) DESC, id DESC LIMIT ? OFFSET ?`,
    args: [safeLimit, offset],
  });

  return {
    blogs: listRes.rows.map(mapBlogRow),
    pagination: {
      page: safePage,
      limit: safeLimit,
      total,
      totalPages: Math.max(1, Math.ceil(total / safeLimit)),
    },
  };
}

export async function getBlogById(id) {
  const db = await getDb();
  const res = await db.execute({
    sql: "SELECT * FROM blogs WHERE id = ? LIMIT 1",
    args: [Number(id)],
  });
  return mapBlogRow(res.rows[0]);
}

export async function getPublishedBlogBySlug(slug) {
  const db = await getDb();
  const res = await db.execute({
    sql: "SELECT * FROM blogs WHERE slug = ? AND status = 'published' LIMIT 1",
    args: [slug],
  });
  return mapBlogRow(res.rows[0]);
}

export async function getBlogBySlug(slug) {
  const db = await getDb();
  const res = await db.execute({
    sql: "SELECT * FROM blogs WHERE slug = ? LIMIT 1",
    args: [slug],
  });
  return mapBlogRow(res.rows[0]);
}

export async function createBlog(data) {
  const db = await getDb();
  const now = new Date().toISOString();
  const res = await db.execute({
    sql: `
      INSERT INTO blogs (
        title, slug, shortDescription, description, contentType,
        imageUrl, imageAlt, cloudinaryPublicId, videoUrl, iframeUrl,
        status, seoTitle, metaDescription, primaryKeyword, secondaryKeywords, tags,
        createdAt, updatedAt
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `,
    args: [
      data.title,
      data.slug,
      data.shortDescription,
      data.description,
      data.contentType,
      data.imageUrl || null,
      data.imageAlt || null,
      data.cloudinaryPublicId || null,
      data.videoUrl || null,
      data.iframeUrl || null,
      data.status,
      data.seoTitle || null,
      data.metaDescription || null,
      data.primaryKeyword || null,
      data.secondaryKeywords || null,
      data.tags || null,
      now,
      now,
    ],
  });

  return getBlogById(Number(res.lastInsertRowid));
}

export async function updateBlog(id, data) {
  const db = await getDb();
  const now = new Date().toISOString();
  await db.execute({
    sql: `
      UPDATE blogs
      SET
        title = ?,
        slug = ?,
        shortDescription = ?,
        description = ?,
        contentType = ?,
        imageUrl = ?,
        imageAlt = ?,
        cloudinaryPublicId = ?,
        videoUrl = ?,
        iframeUrl = ?,
        status = ?,
        updatedAt = ?
      WHERE id = ?
    `,
    args: [
      data.title,
      data.slug,
      data.shortDescription,
      data.description,
      data.contentType,
      data.imageUrl || null,
      data.imageAlt || null,
      data.cloudinaryPublicId || null,
      data.videoUrl || null,
      data.iframeUrl || null,
      data.status,
      now,
      Number(id),
    ],
  });

  return getBlogById(Number(id));
}

export async function deleteBlog(id) {
  const db = await getDb();
  await db.execute({
    sql: "DELETE FROM blogs WHERE id = ?",
    args: [Number(id)],
  });
}
