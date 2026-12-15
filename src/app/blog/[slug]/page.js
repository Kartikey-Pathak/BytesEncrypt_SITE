import { Suspense } from "react";
import { redirect } from "next/navigation";

async function BlogSlugRedirectInner({ params }) {
  const { slug } = await params;
  redirect(`/blogs/${slug}`);
}

export default function BlogSlugRedirect({ params }) {
  return (
    <Suspense fallback={null}>
      <BlogSlugRedirectInner params={params} />
    </Suspense>
  );
}
