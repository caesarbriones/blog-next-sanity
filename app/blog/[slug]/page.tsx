import { client } from "@/lib/sanity";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import LikeButton from "@/components/like-button";

async function getPost(slug: string) {
  const query = `*[_type == "post" && slug.current == $slug][0]{
    title,
    body,
    publishedAt,
    _createdAt,
    likes,
    "imageUrl": coalesce(
      mainImage.asset->url,
      coverImage.asset->url,
      image.asset->url,
      heroImage.asset->url
    ),
    "imageAlt": coalesce(
      mainImage.alt,
      coverImage.alt,
      image.alt,
      heroImage.alt
    )
  }`;

  return client.fetch(query, { slug });
}

function portableTextToPlainText(value: any): string {
  if (!Array.isArray(value)) return "";

  return value
    .map((block) => {
      if (!block || block._type !== "block" || !Array.isArray(block.children)) {
        return "";
      }

      return block.children
        .map((child: any) => (typeof child?.text === "string" ? child.text : ""))
        .join("");
    })
    .filter(Boolean)
    .join("\n\n");
}

function estimateReadingTimeMinutes(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  if (!words) return 0;
  return Math.max(1, Math.round(words / 200));
}

export default async function PostPage({ params }: any) {
  const resolvedParams = await Promise.resolve(params);
  const slug = resolvedParams?.slug;

  if (!slug || typeof slug !== "string") {
    notFound();
  }

  const post = await getPost(slug);

  if (!post) {
    notFound();
  }

  const dateValue = post.publishedAt ?? post._createdAt;
  const dateLabel = dateValue
    ? new Date(dateValue).toLocaleDateString("es-MX", {
        year: "numeric",
        month: "long",
        day: "2-digit",
      })
    : null;

  const bodyText = portableTextToPlainText(post.body);
  const readTimeMinutes = estimateReadingTimeMinutes(bodyText);

  return (
    <article className="space-y-8">
      <div className="space-y-4">
        <Link
          href="/"
          className="inline-flex items-center text-sm font-medium text-foreground/70 hover:text-foreground"
        >
          ← Volver
        </Link>

        <header className="space-y-3">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-foreground/60">
            <span className="font-medium text-foreground/70">Cesar Briones</span>
            {dateLabel ? <span>{dateLabel}</span> : null}
            {readTimeMinutes ? <span>· {readTimeMinutes} min</span> : null}
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              {post.title}
            </h1>
            <LikeButton slug={slug} initialLikes={post.likes || 0} />
          </div>
        </header>
      </div>

      {post.imageUrl ? (
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-black/5 bg-muted shadow-sm dark:border-white/10">
          <Image
            src={post.imageUrl}
            alt={post.imageAlt ?? post.title ?? ""}
            fill
            className="object-cover"
            sizes="(min-width: 768px) 768px, 100vw"
            priority
          />
        </div>
      ) : null}

      {bodyText ? (
        <div className="space-y-5 text-[15px] leading-7 text-foreground/80 sm:text-base sm:leading-8">
          {bodyText.split("\n\n").map((paragraph, idx) => (
            <p key={idx} className="whitespace-pre-wrap">
              {paragraph}
            </p>
          ))}
        </div>
      ) : (
        <p className="text-base text-foreground/70">Sin contenido.</p>
      )}
    </article>
  );
}