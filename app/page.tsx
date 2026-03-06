import { client } from "@/lib/sanity";
import Image from "next/image";
import Link from "next/link";
import ContactForm from "@/components/contact-form";

async function getPosts() {
  const query = `*[_type == "post"] | order(coalesce(publishedAt, _createdAt) desc){
    title,
    slug,
    publishedAt,
    _createdAt,
    body,
    "excerpt": coalesce(
      string(body[].children[].text)[0..100],
      body[].children[].text[0..100],
      title + "."
    ),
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

  return client.fetch(query);
}

export default async function Home() {
  const posts = await getPosts();
  const latestPost = posts?.[0] ?? null;
  const feedPosts = Array.isArray(posts) ? posts.slice(1) : [];

  return (
    <div className="space-y-16">
      <section className="grid gap-8 md:grid-cols-[auto,1fr] md:items-start">
        <div className="flex items-start">
          <div className="relative h-40 w-40 overflow-hidden rounded-full bg-muted sm:h-56 sm:w-56">
            <Image
              src="/avatar_my.jpeg"
              alt="Avatar de Cesar Briones"
              fill
              className="object-cover"
              sizes="(min-width: 640px) 224px, 160px"
              priority
            />
          </div>
        </div>

        <div className="space-y-4">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            ¡Hola! Soy Cesar Briones
          </h1>
          <p className="text-lg font-medium text-foreground/80">
            Ingeniero en sistemas apasionado por analizar historias
          </p>
          <p className="max-w-3xl text-sm leading-relaxed text-foreground/60">
            Aquí comparto mis reflexiones sobre series, películas y libros, junto con análisis de mi día a día. Me gusta desglosar tramas, encontrar significados ocultos y conectar el entretenimiento con experiencias cotidianas. También encontrarás recomendaciones, pensamientos sueltos y aprendizajes de mi vida como ingeniero.
          </p>
        </div>
      </section>

      <section className="grid gap-10 lg:grid-cols-[1fr,320px]">
        <div id="posts" className="scroll-mt-24 space-y-10">
          {feedPosts.map((post: any) => {
            const slug = post.slug?.current;
            if (!slug || typeof slug !== "string") return null;

            const href = `/blog/${slug}`;
            const dateValue = post.publishedAt ?? post._createdAt;
            const dateLabel = dateValue
              ? new Date(dateValue).toLocaleDateString("es-MX", {
                  year: "numeric",
                  month: "short",
                  day: "2-digit",
                })
              : null;

            return (
              <article key={slug} className="space-y-3">
                {post.imageUrl ? (
                  <Link
                    href={href}
                    className="group relative block aspect-[16/9] w-full max-w-md overflow-hidden rounded-xl bg-muted"
                  >
                    <Image
                      src={post.imageUrl}
                      alt={post.imageAlt ?? post.title ?? ""}
                      fill
                      className="object-cover transition duration-300 group-hover:scale-[1.02] group-hover:opacity-80"
                      sizes="(min-width: 1024px) 384px, 100vw"
                    />
                  </Link>
                ) : null}

                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="rounded border border-black/10 px-2 py-0.5 text-[10px] font-semibold tracking-[0.25em] text-foreground/60 dark:border-white/15">
                      JOURNAL
                    </span>
                    {dateLabel ? (
                      <span className="text-xs text-foreground/50">
                        {dateLabel}
                      </span>
                    ) : null}
                  </div>

                  <h3 className="text-base font-semibold tracking-tight">
                    <Link href={href} className="hover:underline">
                      {post.title}
                    </Link>
                  </h3>

                  {post.excerpt && post.excerpt !== post.title + "." ? (
                    <p className="text-sm leading-relaxed text-foreground/60">
                      {post.excerpt}
                      {post.excerpt.length >= 100 ? "…" : ""}
                    </p>
                  ) : null}

                  <Link href={href} className="inline-flex items-center justify-center rounded-lg bg-black px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-black/90 dark:bg-white dark:text-black dark:hover:bg-white/90">
                    LEER MÁS
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <aside className="space-y-4 lg:pt-16">
          <h2 className="text-lg font-semibold tracking-tight text-foreground/60">
            ÚLTIMO POST
          </h2>

          {latestPost?.slug?.current ? (
            <div className="space-y-3">
              {latestPost.imageUrl ? (
                <Link
                  href={`/blog/${latestPost.slug.current}`}
                  className="group relative block aspect-[16/10] w-full overflow-hidden rounded-2xl bg-muted"
                >
                  <Image
                    src={latestPost.imageUrl}
                    alt={latestPost.imageAlt ?? latestPost.title ?? ""}
                    fill
                    className="object-cover transition duration-300 group-hover:scale-[1.02] group-hover:opacity-80"
                    sizes="(min-width: 1024px) 320px, 100vw"
                  />
                </Link>
              ) : null}

              <div className="space-y-2">
                <h3 className="text-base font-semibold tracking-tight">
                  <Link
                    href={`/blog/${latestPost.slug.current}`}
                    className="hover:underline"
                  >
                    {latestPost.title}
                  </Link>
                </h3>
                {latestPost.excerpt && latestPost.excerpt !== latestPost.title + "." ? (
                  <p className="text-sm leading-relaxed text-foreground/60">
                    {latestPost.excerpt}
                    {latestPost.excerpt.length >= 100 ? "…" : ""}
                  </p>
                ) : null}
                <Link
                  href={`/blog/${latestPost.slug.current}`}
                  className="inline-flex items-center justify-center rounded-lg bg-black px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-black/90 dark:bg-white dark:text-black dark:hover:bg-white/90"
                >
                  LEER MÁS
                </Link>
              </div>
            </div>
          ) : (
            <p className="text-sm text-foreground/60">Aún no hay posts.</p>
          )}
        </aside>
      </section>

      <section id="sobre" className="scroll-mt-24">
        <div className="grid gap-6 rounded-2xl border border-black/5 bg-background/70 p-6 dark:border-white/10 md:grid-cols-2">
          <div className="space-y-2">
            <h2 className="text-base font-semibold tracking-tight">Sobre mí</h2>
            <p className="text-sm leading-relaxed text-foreground/60">
              Soy Cesar Briones, ingeniero en sistemas. Me apasiona analizar y desglosar todo tipo de historias: desde las series y películas hasta los libros que me marcan. En este espacio combino mi perspectiva técnica con mi amor por el entretenimiento para ofrecerte análisis profundos, reflexiones cotidianas y recomendaciones honestas.
            </p>
          </div>
          <div id="contacto" className="space-y-4">
            <h3 className="text-base font-semibold tracking-tight">Contacto</h3>
            <p className="text-sm leading-relaxed text-foreground/60">
              Si quieres platicar o recomendarme una serie, escríbeme usando el formulario siguiente.
            </p>
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}