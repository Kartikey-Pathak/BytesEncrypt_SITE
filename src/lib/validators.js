const DEFAULT_IFRAME_DOMAINS = [
  "youtube.com",
  "www.youtube.com",
  "youtube-nocookie.com",
  "www.youtube-nocookie.com",
  "player.vimeo.com",
  "vimeo.com",
  "codepen.io",
  "codesandbox.io",
  "stackblitz.com",
  "figma.com",
  "www.figma.com",
  "docs.google.com",
  "drive.google.com",
  "loom.com",
  "www.loom.com",
];

export function getAllowedIframeDomains() {
  const envVal = process.env.ALLOWED_IFRAME_DOMAINS;
  if (!envVal || !envVal.trim()) {
    return DEFAULT_IFRAME_DOMAINS;
  }
  return envVal
    .split(",")
    .map((d) => d.trim().toLowerCase())
    .filter(Boolean);
}

export function slugify(input) {
  return String(input || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 120);
}

export function isValidSlug(slug) {
  return typeof slug === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) && slug.length <= 120;
}

function isPrivateOrLocalHost(hostname) {
  const host = hostname.toLowerCase();
  if (
    host === "localhost" ||
    host === "127.0.0.1" ||
    host === "::1" ||
    host.endsWith(".local") ||
    host.startsWith("10.") ||
    host.startsWith("192.168.") ||
    host.startsWith("169.254.") ||
    /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
  ) {
    return true;
  }
  return false;
}

/**
 * Validates and normalizes supported video URLs (YouTube, Vimeo, Loom)
 * into safe HTTPS embed URLs. Rejects arbitrary HTML, javascript:, or unsupported hosts.
 */
export function sanitizeVideoEmbedUrl(rawUrl) {
  if (typeof rawUrl !== "string") return { valid: false, error: "Video URL is required." };
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.length > 1000 || /[<>'"`\s]/.test(trimmed)) {
    return { valid: false, error: "Invalid characters in video URL." };
  }

  let parsed;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { valid: false, error: "Please enter a valid HTTPS video URL." };
  }

  if (parsed.protocol !== "https:") {
    return { valid: false, error: "Only HTTPS video URLs are allowed." };
  }

  if (isPrivateOrLocalHost(parsed.hostname)) {
    return { valid: false, error: "Local or private network URLs are not allowed." };
  }

  const host = parsed.hostname.toLowerCase();

  // YouTube
  if (
    host === "youtube.com" ||
    host === "www.youtube.com" ||
    host === "m.youtube.com" ||
    host === "youtube-nocookie.com" ||
    host === "www.youtube-nocookie.com"
  ) {
    let videoId = "";
    if (parsed.pathname.startsWith("/embed/")) {
      videoId = parsed.pathname.split("/embed/")[1]?.split("/")[0] || "";
    } else if (parsed.pathname.startsWith("/shorts/")) {
      videoId = parsed.pathname.split("/shorts/")[1]?.split("/")[0] || "";
    } else {
      videoId = parsed.searchParams.get("v") || "";
    }
    if (!/^[a-zA-Z0-9_-]{6,20}$/.test(videoId)) {
      return { valid: false, error: "Could not extract a valid YouTube video ID." };
    }
    return {
      valid: true,
      embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}`,
      provider: "YouTube",
    };
  }

  if (host === "youtu.be") {
    const videoId = parsed.pathname.replace(/^\//, "").split("/")[0] || "";
    if (!/^[a-zA-Z0-9_-]{6,20}$/.test(videoId)) {
      return { valid: false, error: "Could not extract a valid youtu.be video ID." };
    }
    return {
      valid: true,
      embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}`,
      provider: "YouTube",
    };
  }

  // Vimeo
  if (host === "vimeo.com" || host === "www.vimeo.com" || host === "player.vimeo.com") {
    const parts = parsed.pathname.split("/").filter(Boolean);
    const idCandidate = parts[parts.length - 1] || "";
    if (!/^\d{5,15}$/.test(idCandidate)) {
      return { valid: false, error: "Could not extract a valid Vimeo video ID." };
    }
    return {
      valid: true,
      embedUrl: `https://player.vimeo.com/video/${idCandidate}`,
      provider: "Vimeo",
    };
  }

  // Loom
  if (host === "loom.com" || host === "www.loom.com") {
    const match = parsed.pathname.match(/\/(?:share|embed)\/([a-f0-9]{20,40})/i);
    if (!match) {
      return { valid: false, error: "Could not extract a valid Loom video ID." };
    }
    return {
      valid: true,
      embedUrl: `https://www.loom.com/embed/${match[1]}`,
      provider: "Loom",
    };
  }

  return {
    valid: false,
    error: "Supported video providers: YouTube, Vimeo, and Loom.",
  };
}

/**
 * Validates iframe embed URLs against the configured domain allowlist.
 */
export function sanitizeIframeUrl(rawUrl) {
  if (typeof rawUrl !== "string") return { valid: false, error: "iframe URL is required." };
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.length > 1500 || /[<>'"`\s]/.test(trimmed)) {
    return { valid: false, error: "Invalid characters in iframe URL." };
  }

  let parsed;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { valid: false, error: "Please enter a valid HTTPS iframe URL." };
  }

  if (parsed.protocol !== "https:") {
    return { valid: false, error: "Only HTTPS iframe URLs are allowed." };
  }

  if (isPrivateOrLocalHost(parsed.hostname)) {
    return { valid: false, error: "Local or private network URLs are not allowed." };
  }

  const host = parsed.hostname.toLowerCase();
  const allowed = getAllowedIframeDomains();

  const isAllowed = allowed.some(
    (domain) => host === domain || host.endsWith(`.${domain}`)
  );

  if (!isAllowed) {
    return {
      valid: false,
      error: `Domain "${host}" is not in the allowed iframe domain allowlist.`,
    };
  }

  return {
    valid: true,
    embedUrl: parsed.toString(),
    domain: host,
  };
}

export function validateBlogPayload(body) {
  const errors = [];

  const title = typeof body?.title === "string" ? body.title.trim() : "";
  if (title.length < 3 || title.length > 180) {
    errors.push("Title must be between 3 and 180 characters.");
  }

  const rawSlug =
    typeof body?.slug === "string" && body.slug.trim()
      ? slugify(body.slug)
      : slugify(title);
  if (!isValidSlug(rawSlug)) {
    errors.push("Slug must contain lowercase letters, numbers, and hyphens only.");
  }

  const shortDescription =
    typeof body?.shortDescription === "string"
      ? body.shortDescription.trim()
      : "";
  if (shortDescription.length < 10 || shortDescription.length > 400) {
    errors.push("Short description must be between 10 and 400 characters.");
  }

  const description =
    typeof body?.description === "string" ? body.description.trim() : "";
  if (description.length < 20 || description.length > 50000) {
    errors.push("Full description must be between 20 and 50,000 characters.");
  }

  const contentType = body?.contentType;
  if (!["image", "video", "iframe"].includes(contentType)) {
    errors.push("Content type must be image, video, or iframe.");
  }

  const status = body?.status === "published" ? "published" : "draft";

  let imageUrl = null;
  let imageAlt = null;
  let cloudinaryPublicId = null;
  let videoUrl = null;
  let iframeUrl = null;

  if (contentType === "image") {
    const rawImg = typeof body?.imageUrl === "string" ? body.imageUrl.trim() : "";
    if (!rawImg) {
      errors.push("An uploaded image is required for an Image Blog.");
    } else if (rawImg.startsWith("/") && !rawImg.startsWith("//")) {
      imageUrl = rawImg;
    } else {
      try {
        const u = new URL(rawImg);
        if (u.protocol !== "https:") {
          errors.push("Image URL must use HTTPS.");
        } else {
          imageUrl = u.toString();
        }
      } catch {
        errors.push("Invalid image URL.");
      }
    }
    imageAlt =
      typeof body?.imageAlt === "string" && body.imageAlt.trim()
        ? body.imageAlt.trim().slice(0, 200)
        : title;
    cloudinaryPublicId =
      typeof body?.cloudinaryPublicId === "string" &&
      body.cloudinaryPublicId.trim()
        ? body.cloudinaryPublicId.trim().slice(0, 300)
        : null;
  }

  if (contentType === "video") {
    const res = sanitizeVideoEmbedUrl(body?.videoUrl);
    if (!res.valid) {
      errors.push(res.error);
    } else {
      videoUrl = res.embedUrl;
    }
  }

  if (contentType === "iframe") {
    const res = sanitizeIframeUrl(body?.iframeUrl);
    if (!res.valid) {
      errors.push(res.error);
    } else {
      iframeUrl = res.embedUrl;
    }
  }

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    data: {
      title,
      slug: rawSlug,
      shortDescription,
      description,
      contentType,
      imageUrl,
      imageAlt,
      cloudinaryPublicId,
      videoUrl,
      iframeUrl,
      status,
    },
  };
}
