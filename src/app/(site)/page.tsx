import { DrillFace } from "@/components/bits";
import { prisma } from "@/lib/db";
import { publicBrand } from "@/lib/settings";
import { SEEDED_LINE, SEEDED_PROMPT } from "@/lib/words";

export default async function HomePage() {
  const brand = await publicBrand();
  let posts: { slug: string; title: string; excerpt: string }[] = [];
  let quotes: { id: string; name: string; role: string; quote: string }[] = [];
  try {
    posts = await prisma.blogPost.findMany({
      where: { published: true },
      orderBy: { publishedAt: "desc" },
      take: 3,
      select: { slug: true, title: true, excerpt: true },
    });
    quotes = await prisma.testimonial.findMany({
      where: { published: true },
      orderBy: { sortOrder: "asc" },
      take: 3,
    });
  } catch {
    posts = [];
    quotes = [];
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: brand.companyName,
    applicationCategory: "EducationalApplication",
    operatingSystem: "Web",
    description:
      "Drill Card stores a prompt and required whole words. A learner pastes an answer. DRILL files the required words that are missing.",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };

  return (
    <div className="stack">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <section className="hero">
        <div>
          <p className="kicker">{brand.deskName}</p>
          <h1>Black field. Green type. Missing words, filed.</h1>
          <p>
            A card carries a prompt and the whole words the answer must contain. The learner pastes text. DRILL files the
            required words that are missing. The paste stays text. Drill Card does not compile it, run it, or grade it as a program.
          </p>
          <p className="link-row">
            <a className="btn" href="/sample">
              See the seeded card
            </a>
            <a className="btn btn-ghost" href="/words">
              How whole words work
            </a>
          </p>
        </div>
        <DrillFace lane="Functions" prompt={SEEDED_PROMPT} line={SEEDED_LINE} />
      </section>

      <section className="grid-3">
        <article className="panel">
          <h2>1. The card</h2>
          <p>A coach writes a prompt and a short list of required words. The list is visible before anyone pastes.</p>
        </article>
        <article className="panel">
          <h2>2. The paste</h2>
          <p>A learner pastes an answer. Extra words are allowed. Only the required list is checked, token by token.</p>
        </article>
        <article className="panel">
          <h2>3. The filing</h2>
          <p>A DRILL job writes a line such as Missing: return. If every required word is present, the line is Missing: none.</p>
        </article>
      </section>

      <section className="panel">
        <p className="kicker">Seeded filing</p>
        <h2>{SEEDED_LINE}</h2>
        <p>
          The seeded answer contains the whole word function and does not contain the whole word return. DRILL files return.
          A longer word such as returning does not count. Letter case does not count. The flag drillEnabled starts on, so the
          seed job writes the line instead of leaving older filings untouched.
        </p>
        <p className="link-row">
          <a href="/filing">How DRILL files</a>
          <a href="/the-card">What a card holds</a>
          <a href="/lanes">Practice lanes</a>
        </p>
      </section>

      {quotes.length ? (
        <section className="grid-3">
          {quotes.map((item) => (
            <blockquote className="quote" key={item.id}>
              <p>{item.quote}</p>
              <p className="muted small">
                {item.name}, {item.role}
              </p>
            </blockquote>
          ))}
        </section>
      ) : null}

      <section>
        <div className="split">
          <h2>From the journal</h2>
          <a href="/blog">All posts</a>
        </div>
        <div className="grid-3">
          {posts.map((post) => (
            <article className="panel" key={post.slug}>
              <h3>
                <a href={`/blog/${post.slug}`}>{post.title}</a>
              </h3>
              <p>{post.excerpt}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
