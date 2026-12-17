"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Playfair_Display, Source_Serif_4, DM_Sans } from "next/font/google";
import {
  Facebook, Linkedin, Mail, Link2, Check, Clock, ArrowUpRight,
  Landmark, MapPin, CalendarDays, Music2, Users, Handshake,
} from "lucide-react";
import { FaXTwitter, FaRedditAlien } from "react-icons/fa6";

const display = Playfair_Display({ subsets: ["latin"], style: ["normal", "italic"] });
const serif = Source_Serif_4({ subsets: ["latin"] });
const sans = DM_Sans({ subsets: ["latin"] });

const SITE_URL = "https://www.venture-hive.com";
const ICONS = {
  Venue: Landmark, Location: MapPin, Date: CalendarDays,
  Edition: Music2, Organiser: Users, "Main partner": Handshake,
};
const TOC = [
  ["introduction", "Introduction"],
  ["film-composers", "Film composers come to Paul VI Hall"],
  ["concert-information", "Concert information"],
  ["sources", "Sources and further reading"],
];
const round =
  "w-10 h-10 rounded-full border border-gray-300 bg-white flex items-center justify-center hover:bg-[#24409a] hover:text-white transition-colors";

// Wraps the given phrases in links without changing the text itself
function withLinks(text, links = []) {
  return links.reduce(
    (parts, { phrase, url }) =>
      parts.flatMap((part) => {
        if (typeof part !== "string" || !part.includes(phrase)) return [part];
        const i = part.indexOf(phrase);
        return [
          part.slice(0, i),
          <a key={phrase} href={url} target="_blank" rel="noopener noreferrer"
            className="text-[#24409a] underline underline-offset-4 decoration-[#24409a]/40 hover:decoration-[#24409a]">
            {phrase}
          </a>,
          part.slice(i + phrase.length),
        ];
      }),
    [text]
  );
}

function SideTitle({ children }) {
  return (
    <div className="border-t border-[#0f1424] mb-4 relative pt-4">
      <span className="absolute -top-0.5 left-0 w-10 h-[3px] bg-[#24409a]" />
      <h2 className={`${display.className} text-xl font-bold`}>{children}</h2>
    </div>
  );
}

export default function VaticanConcertArticlePage({ article, category }) {
  const [activeId, setActiveId] = useState("introduction");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActiveId(e.target.id)),
      { rootMargin: "-20% 0px -65% 0px" }
    );
    TOC.filter(([id]) => id !== "concert-information").forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Sidebar scrolls with the page, then holds once its bottom is in view
  const asideRef = useRef(null);
  useEffect(() => {
    const el = asideRef.current;
    const place = () => {
      el.style.top = `${Math.min(24, window.innerHeight - el.offsetHeight - 24)}px`;
    };
    const resizer = new ResizeObserver(place);
    resizer.observe(el);
    window.addEventListener("resize", place);
    return () => {
      resizer.disconnect();
      window.removeEventListener("resize", place);
    };
  }, []);

  const authorHref = `/authors#${(article.authorCategory || category).toLowerCase()}`;
  const shareUrl = `${SITE_URL}/${category}/${article.slug}`;
  const url = encodeURIComponent(shareUrl);
  const title = encodeURIComponent(article.heading);
  const shares = [
    ["Facebook", Facebook, `https://www.facebook.com/sharer/sharer.php?u=${url}`],
    ["X", FaXTwitter, `https://twitter.com/intent/tweet?url=${url}&text=${title}`],
    ["LinkedIn", Linkedin, `https://www.linkedin.com/sharing/share-offsite/?url=${url}`],
  ];
  const shareLink = ([name, Icon, href]) => (
    <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Share on ${name}`} title={`Share on ${name}`} className={round}>
      <Icon size={15} />
    </a>
  );
  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const { intro, sections } = article.detailcontents;
  const headline = article.heading.split(new RegExp(`(${article.highlightWords.join("|")})`));
  const more = article.moreCoverage || [];
  const body = `${serif.className} text-base md:text-[17px] leading-[1.7] text-[#252a37]`;

  return (
    <div className={`${sans.className} bg-white text-[#0f1424]`}>
      {/* HERO */}
      <header className="grid lg:grid-cols-[48%_52%] bg-[#faf8f4]">
        <div className="px-5 md:pl-20 md:pr-10 py-10 lg:py-14 self-center">
          <p className="flex items-center gap-3 text-sm font-bold tracking-[0.18em] uppercase text-[#24409a] mb-5">
            <span className="w-8 h-0.5 bg-[#24409a]" />
            {article.authorCategory}
          </p>
          <h1 className={`${display.className} text-4xl md:text-5xl xl:text-6xl font-bold leading-[1.1] mb-6`}>
            {headline.map((part, i) =>
              article.highlightWords.includes(part)
                ? <em key={i} className="text-[#24409a]">{part}</em>
                : part
            )}
          </h1>
          <p className="text-lg leading-relaxed text-[#4a5060] max-w-xl">{article.subtitle}</p>
        </div>
        <div className="relative aspect-[3/2] lg:aspect-auto lg:min-h-[540px]">
          <Image src={article.image} alt={article.alt} fill priority sizes="(max-width: 1024px) 100vw, 52vw" className="object-cover object-[65%_center]" />
        </div>
      </header>

      <div className="px-5 md:px-20">
        {/* BYLINE */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-5 border-b border-gray-200 text-sm">
          <div className="flex flex-wrap items-center gap-4 text-gray-600">
            {article.author && (
              <span className="flex items-center gap-3">
                <Image src={article.author.profileImage} alt={article.author.name} width={40} height={40} className="w-10 h-10 rounded-full object-cover" />
                <span>By <Link href={authorHref} className="font-bold text-[#0f1424] hover:underline">{article.author.name}</Link></span>
              </span>
            )}
            <time dateTime={article.datePublished}>{article.publishedDate}</time>
            <span className="flex items-center gap-1.5"><Clock size={15} />{article.readingTime}</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold tracking-[0.15em] uppercase text-gray-600 mr-2">Share this article</span>
            {shares.map(shareLink)}
            <a href={`mailto:?subject=${title}&body=${url}`} aria-label="Share by email" className={round}><Mail size={15} /></a>
            <button type="button" onClick={copyLink} aria-label={copied ? "Link copied" : "Copy link"} className={round}>
              {copied ? <Check size={15} /> : <Link2 size={15} />}
            </button>
          </div>
        </div>
        {article.disclosure && <p className="mt-4 text-sm font-semibold text-gray-600">{article.disclosure}</p>}

        <div className="grid lg:grid-cols-[minmax(0,1fr)_340px] gap-12 xl:gap-20 py-8">
          {/* ARTICLE */}
          <article className="max-w-3xl">
            <div id="introduction" className="scroll-mt-6">
              <p className={`${body} font-semibold !text-lg md:!text-[19px] mb-5 first-letter:float-left first-letter:text-[4.3rem] first-letter:leading-[0.85] first-letter:mr-3 first-letter:mt-1 first-letter:text-[#24409a]`}>
                {intro.text}
              </p>
              {sections[0].paragraphs.map((p, i) => (
                <p key={i} className={`${body} mb-5`}>{withLinks(p.text, p.links)}</p>
              ))}
            </div>
            <section id="film-composers" className="scroll-mt-6 mt-10">
              <h2 className={`${display.className} text-2xl md:text-3xl font-bold mb-5`}>{sections[1].title}</h2>
              {sections[1].paragraphs.map((p, i) => (
                <p key={i} className={`${body} mb-5`}>{withLinks(p.text, p.links)}</p>
              ))}
            </section>

            <section id="sources" className="scroll-mt-6 mt-10 border-t border-[#0f1424] pt-5">
              <h2 className={`${display.className} text-xl md:text-2xl font-bold mb-3`}>Sources and further reading</h2>
              <ol>
                {article.sources.map((s, i) => (
                  <li key={s.url} className="border-b border-gray-200">
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 py-2.5 text-sm hover:bg-[#eef2fb]">
                      <span className={`${serif.className} italic text-[#24409a]`}>{String(i + 1).padStart(2, "0")}</span>
                      <span className="flex-1"><strong>{s.name}</strong> <span className="text-gray-600">— {s.detail}</span></span>
                      <ArrowUpRight size={16} className="shrink-0 text-[#24409a]" />
                    </a>
                  </li>
                ))}
              </ol>
              <ul className="flex flex-wrap gap-4 mt-5 text-sm font-bold text-[#24409a]">
                {article.hashTags.map((tag) => <li key={tag}>#{tag}</li>)}
              </ul>
            </section>
          </article>

          {/* SIDEBAR */}
          <aside ref={asideRef} className="space-y-10 lg:sticky lg:self-start">
            <nav aria-label="In this article">
              <SideTitle>In this article</SideTitle>
              <ol>
                {TOC.map(([id, label], i) => (
                  <li key={id} className="border-b border-gray-200">
                    <a href={`#${id}`} onClick={() => setActiveId(id)} className={`flex gap-4 py-2.5 text-sm ${activeId === id ? "text-[#24409a] font-bold" : ""}`}>
                      <span className={`${serif.className} italic text-[#7b86ad]`}>0{i + 1}</span>
                      <span className="flex-1">{label}</span>
                      {activeId === id && <ArrowUpRight size={15} />}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <section id="concert-information" className="scroll-mt-6 bg-[#eef2fb]">
              <Image src="/images/vatican-illustration.webp" alt="Illustration of St Peter’s Basilica and the Vatican skyline" width={1011} height={505} sizes="(max-width: 1024px) 100vw, 340px" className="w-full h-auto" />
              <div className="p-5">
                <h2 className={`${display.className} text-xl font-bold text-[#152357] pb-3 border-b border-gray-300`}>Concert information</h2>
                <dl>
                  {Object.entries(article.concertInfo).map(([label, value]) => {
                    const Icon = ICONS[label];
                    return (
                      <div key={label} className="flex items-center justify-between gap-3 py-3 border-b border-gray-300/70 text-sm">
                        <dt className="flex items-center gap-2 text-gray-600"><Icon size={16} className="text-[#24409a]" />{label}</dt>
                        <dd className="font-bold text-right">{value}</dd>
                      </div>
                    );
                  })}
                </dl>
              </div>
            </section>

            <section>
              <SideTitle>Related stories</SideTitle>
              {article.relatedStories?.map((s) => (
                <Link key={s.slug} href={`/${s.category}/${s.slug}`} title={s.heading} className="flex gap-4 py-4 border-b border-gray-200 group">
                  <span className="relative w-20 h-20 shrink-0">
                    <Image src={s.image} alt={s.heading} fill sizes="80px" className="object-cover" />
                  </span>
                  <span>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-[#24409a]">{s.category}</span>
                    <span className={`${serif.className} block text-sm font-semibold leading-snug group-hover:text-[#24409a]`}>{s.heading}</span>
                  </span>
                </Link>
              ))}
            </section>

            {article.author && (
              <section className="rounded-lg border border-gray-200 p-5">
                <h2 className={`${display.className} text-xl font-bold mb-4`}>Author</h2>
                <div className="flex items-center gap-3">
                  <Image src={article.author.profileImage} alt={article.author.name} width={48} height={48} className="w-12 h-12 rounded-full object-cover" />
                  <div className="flex-1">
                    <Link href={authorHref} className="block font-bold hover:text-[#24409a] hover:underline">{article.author.name}</Link>
                    <p className="text-xs text-gray-600">{article.author.position}</p>
                  </div>
                  {article.author.social?.twitter && (
                    <a href={article.author.social.twitter} target="_blank" rel="noopener noreferrer" aria-label={`${article.author.name} on X`}>
                      <FaXTwitter size={15} />
                    </a>
                  )}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-gray-700">{article.author.bio}</p>
              </section>
            )}
          </aside>
        </div>

        <div className="flex flex-wrap items-center gap-2 py-5 border-t border-gray-200">
          <span className="text-xs font-bold tracking-[0.15em] uppercase text-gray-600 mr-3">Share this article</span>
          {shares.map(shareLink)}
          {shareLink(["Reddit", FaRedditAlien, `https://www.reddit.com/submit?url=${url}&title=${title}`])}
        </div>

        {/* MORE COVERAGE: three cards */}
        {more.length > 0 && (
          <section className="border-t-4 border-double border-[#0f1424] pt-4 pb-10">
            <h2 className={`${display.className} text-2xl md:text-3xl font-bold mb-5`}>More Arts Coverage</h2>
            <div className="grid sm:grid-cols-3 gap-6">
              {more.slice(0, 3).map((item) => (
                <Link key={item.slug} href={`/${category}/${item.slug}`} title={item.heading} className="group">
                  <span className="relative block aspect-[7/3.6] mb-3">
                    <Image src={item.image} alt={item.heading} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover" />
                  </span>
                  <span className="block text-xs font-bold uppercase tracking-wider text-[#24409a] mb-1">{item.category}</span>
                  <span className={`${serif.className} block text-base font-semibold leading-snug group-hover:text-[#24409a]`}>{item.heading}</span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}