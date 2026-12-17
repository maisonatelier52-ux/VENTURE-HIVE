import Link from "next/link";
import Image from "next/image";
import {
  Facebook,
  Linkedin,
  Landmark,
  MapPin,
  CalendarDays,
  Music,
  Users,
  Handshake,
} from "lucide-react";
import { FaXTwitter, FaRedditAlien } from "react-icons/fa6";
import ClientRightSidebar from "./Clientrightsidebar";
import { slugify } from "./slugify";

const SITE_URL = "https://www.venture-hive.com";

// Paragraph text in the json can carry inline links written as
// [link text](https://example.com). This turns them into real <a> tags and
// leaves every other character exactly as written.
const LINK_PATTERN = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g;

function RichText({ text }) {
  const parts = [];
  let last = 0;
  let match;
  LINK_PATTERN.lastIndex = 0;

  while ((match = LINK_PATTERN.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    parts.push(
      <a
        key={`${match.index}-${match[2]}`}
        href={match[2]}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#6f4f24] underline decoration-[#b88a44]/60 underline-offset-4 hover:text-[#1a1a1a] hover:decoration-[#1a1a1a]"
      >
        {match[1]}
      </a>
    );
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));

  return <>{parts}</>;
}

export default function VaticanConcertArticlePage({ article, category }) {
  const shareUrl = `${SITE_URL}/${category}/${article.slug}`;
  const encodedUrl = encodeURIComponent(shareUrl);
  const shareTitle = encodeURIComponent(article.heading);

  const sections = article.detailcontents?.sections || [];
  // First section has no heading in the source article: it is the opening.
  const openingSections = sections.filter((s) => !s.title);
  const titledSections = sections.filter((s) => s.title);

  const info = article.concertInfo;
  const infoItems = info
    ? [
        { icon: Landmark, label: "Venue", value: info.venue },
        { icon: MapPin, label: "Location", value: info.location },
        { icon: CalendarDays, label: "Date", value: info.date },
        { icon: Music, label: "Edition", value: "Seventh concert" },
        { icon: Users, label: "Organiser", value: info.organiser },
        { icon: Handshake, label: "Main partner", value: info.mainPartner },
      ]
    : [];

  const timelineId = "seven-editions";
  const infoId = "concert-information";

  // "In This Article" table of contents for the sticky sidebar
  const tocItems = [
    openingSections.length > 0 && { id: "introduction", label: "Introduction" },
    ...titledSections.map((s) => ({ id: slugify(s.title), label: s.title })),
    article.timeline?.length > 0 && {
      id: timelineId,
      label: article.timelineTitle || "Seven editions",
    },
    info && { id: infoId, label: "Concert information" },
    article.sources?.length > 0 && {
      id: "article-sources",
      label: "Sources and further reading",
    },
  ].filter(Boolean);

  return (
    <div className="bg-[#faf8f4]">
      {/* HERO */}
      <figure>
        <div className="relative w-full h-[420px] md:h-[550px] overflow-hidden">
          <Image
            src={article.image}
            alt={article.alt}
            fill
            priority
            quality={90}
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
          <div className="absolute bottom-0 left-0 p-6 md:p-10 max-w-3xl">
            <span className="inline-block bg-white text-[#1a1a1a] text-[11px] tracking-[0.15em] font-semibold px-3 py-1 mb-4">
              {(article.authorCategory || category).toUpperCase()}
            </span>
            <h1 className="text-white font-serif text-3xl md:text-5xl font-semibold leading-tight mb-4">
              {article.heading}
            </h1>
            <p className="text-white/90 text-sm md:text-base italic mb-4 max-w-2xl">
              {article.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-white/90 text-xs">
              {article.author && (
                <div className="flex items-center gap-2">
                  <div className="relative w-6 h-6">
                    <Image
                      src={article.author.profileImage}
                      alt={article.author.name}
                      fill
                      className="rounded-full object-cover"
                      sizes="24px"
                    />
                  </div>
                  <span>By {article.author.name}</span>
                </div>
              )}
              <span>•</span>
              <span>{article.publishedDate}</span>
              <span>•</span>
              <span>{article.readingTime}</span>
            </div>
          </div>
        </div>
        {article.imageCaption && (
          <figcaption className="bg-[#faf5ea] border-b border-[#e8e3da] px-5 md:px-20 py-3 text-xs italic text-[#6b6b6b]">
            {article.imageCaption}
          </figcaption>
        )}
      </figure>

      {/* BODY + SIDEBAR */}
      <div className="px-5 md:px-20 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px] gap-12">
          {/* ARTICLE */}
          <article className="max-w-[760px] mx-auto lg:mx-0 w-full text-sm leading-relaxed text-[#3d3d3d]">
            {/* Opening (no heading) */}
            {openingSections.map((section, sIndex) => (
              <section
                key={`opening-${sIndex}`}
                id="introduction"
                className="mb-10 scroll-mt-24"
              >
                {section.paragraphs?.map((p, pIndex) => (
                  <p
                    key={pIndex}
                    className={`text-justify ${pIndex > 0 ? "mt-4" : ""} ${
                      pIndex === 0
                        ? "text-base md:text-lg text-[#1a1a1a] first-letter:font-serif first-letter:text-6xl first-letter:font-bold first-letter:float-left first-letter:mr-2 first-letter:leading-[0.8] first-letter:text-[#b88a44]"
                        : ""
                    }`}
                  >
                    <RichText text={p.text} />
                  </p>
                ))}
              </section>
            ))}

            {/* Key facts strip */}
            {article.keyFacts?.length > 0 && (
              <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 mb-12">
                {article.keyFacts.map((fact, i) => (
                  <div
                    key={i}
                    className="bg-[#1a1a1a] border-t-2 border-[#b88a44] px-4 py-5"
                  >
                    <p className="font-serif text-xl md:text-2xl font-semibold text-[#e0b672] leading-tight">
                      {fact.value}
                    </p>
                    <p className="text-xs text-white/75 mt-2 leading-snug">
                      {fact.label}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Titled sections */}
            {titledSections.map((section, sIndex) => (
              <section
                key={`titled-${sIndex}`}
                id={slugify(section.title)}
                className="mb-12 scroll-mt-24"
              >
                <h2 className="font-serif text-2xl md:text-3xl font-semibold text-[#1a1a1a] mb-4">
                  {section.title}
                </h2>
                {section.paragraphs?.map((p, pIndex) => (
                  <p
                    key={pIndex}
                    className={`text-justify ${pIndex > 0 ? "mt-4" : ""}`}
                  >
                    <RichText text={p.text} />
                  </p>
                ))}
              </section>
            ))}

            {/* Timeline of the seven editions */}
            {article.timeline?.length > 0 && (
              <section id={timelineId} className="mb-12 scroll-mt-24">
                <h2 className="font-serif text-2xl font-semibold text-[#1a1a1a] mb-6">
                  {article.timelineTitle || "Seven editions"}
                </h2>
                <ol className="relative border-l-2 border-[#e8e3da] ml-3 space-y-6">
                  {article.timeline.map((t, i) => (
                    <li key={i} className="relative pl-8">
                      <span className="absolute -left-[13px] top-0 w-6 h-6 rounded-full bg-[#faf8f4] border-2 border-[#b88a44] flex items-center justify-center text-[10px] font-semibold text-[#b88a44]">
                        {i + 1}
                      </span>
                      <div className="flex flex-col sm:flex-row sm:items-baseline gap-x-4 gap-y-1">
                        <p className="font-serif text-xl font-semibold text-[#1a1a1a] sm:w-14 shrink-0">
                          {t.year}
                        </p>
                        <div>
                          <p className="font-serif text-base font-semibold text-[#1a1a1a]">
                            {t.title}
                          </p>
                          {t.details?.map((d, di) => (
                            <p key={di} className="text-xs text-[#6b6b6b] mt-0.5">
                              {d}
                            </p>
                          ))}
                          {t.tag && (
                            <span className="inline-flex items-center gap-1 mt-2 bg-[#faf5ea] border border-[#e8e3da] text-[#6f4f24] text-[11px] font-medium px-2 py-0.5 rounded-full">
                              <Music size={11} className="text-[#b88a44]" />
                              {t.tag}
                            </span>
                          )}
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>

                {article.choirNote && (
                  <aside className="mt-10 flex gap-4 bg-white border border-[#e8e3da] border-l-4 border-l-[#b88a44] rounded-md p-5">
                    <Music size={20} className="text-[#b88a44] shrink-0 mt-1" />
                    <div>
                      <p className="font-serif text-lg font-semibold text-[#1a1a1a]">
                        {article.choirNote.title}
                      </p>
                      <p className="text-sm text-[#3d3d3d] mt-1">
                        {article.choirNote.text}
                      </p>
                    </div>
                  </aside>
                )}
              </section>
            )}

            {/* Concert information */}
            {info && (
              <section id={infoId} className="mb-12 scroll-mt-24">
                <h2 className="font-serif text-2xl font-semibold text-[#1a1a1a] mb-4">
                  Concert information
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 bg-[#faf5ea] border border-[#e8e3da] rounded-md p-5">
                  {infoItems.map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex items-start gap-3">
                      <Icon size={16} className="text-[#b88a44] mt-0.5 shrink-0" />
                      <div>
                        <p className="text-[11px] uppercase tracking-wide text-[#6b6b6b]">
                          {label}
                        </p>
                        <p className="text-sm text-[#1a1a1a]">{value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Sources */}
            {article.sources?.length > 0 && (
              <section
                id="article-sources"
                aria-labelledby="article-sources-heading"
                className="mb-12 border-t border-[#e8e3da] pt-6 scroll-mt-24"
              >
                <h2
                  id="article-sources-heading"
                  className="font-serif text-xl font-semibold text-[#1a1a1a] mb-2"
                >
                  Sources and further reading
                </h2>
                {article.sourceNote && (
                  <p className="text-sm text-[#6b6b6b] mb-3">
                    {article.sourceNote}
                  </p>
                )}
                <ul className="space-y-2 text-sm">
                  {article.sources.map((source) => (
                    <li key={source.url}>
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#6f4f24] underline underline-offset-4 hover:text-[#1a1a1a]"
                      >
                        {source.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Hashtags */}
            {article.hashTags?.length > 0 && (
              <div className="flex flex-wrap gap-3 bg-[#faf5ea] p-4 rounded-md mb-8">
                {article.hashTags.map((tag, i) => (
                  <span key={i} className="text-xs text-[#6b6b6b]">
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {/* Share row */}
            <div className="flex items-center justify-center gap-4 border-y border-[#e8e3da] py-5 mb-12">
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on Facebook"
                className="w-8 h-8 rounded-full bg-[#1a1a1a] flex items-center justify-center"
              >
                <Facebook size={14} className="text-white" />
              </a>
              <a
                href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${shareTitle}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on X"
                className="w-8 h-8 rounded-full bg-[#1a1a1a] flex items-center justify-center"
              >
                <FaXTwitter size={13} className="text-white" />
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on LinkedIn"
                className="w-8 h-8 rounded-full bg-[#1a1a1a] flex items-center justify-center"
              >
                <Linkedin size={14} className="text-white" />
              </a>
              <a
                href={`https://www.reddit.com/submit?url=${encodedUrl}&title=${shareTitle}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on Reddit"
                className="w-8 h-8 rounded-full bg-[#1a1a1a] flex items-center justify-center"
              >
                <FaRedditAlien size={14} className="text-white" />
              </a>
            </div>

            {/* More Coverage */}
            {article.moreCoverage?.length > 0 && (
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#1a1a1a] mb-6">
                  More Arts Coverage
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {article.moreCoverage.map((item, i) => (
                    <Link
                      href={`/${category}/${item.slug}`}
                      key={i}
                      title={item.heading}
                      className="group"
                    >
                      <div className="relative w-full h-32 overflow-hidden rounded mb-3">
                        <Image
                          src={item.image}
                          alt={item.heading}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                      </div>
                      <p className="text-[11px] uppercase tracking-wide text-[#b88a44] mb-1">
                        {item.category}
                      </p>
                      <p className="text-sm font-medium text-[#1a1a1a] group-hover:text-[#b88a44] transition-colors">
                        {item.heading}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </article>

          {/* SIDEBAR — same sticky sidebar the other client articles use
              (share, reading time, table of contents, related stories, author). */}
          <div>
            <ClientRightSidebar
              article={article}
              tocItems={tocItems}
              shareUrl={shareUrl}
            />
          </div>
        </div>
      </div>
    </div>
  );
}