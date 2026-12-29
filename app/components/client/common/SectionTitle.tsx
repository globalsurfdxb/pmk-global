"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  /** text or CMS HTML */
  title: string;
  as?: ElementType;
  className?: string;
  /** animates in last, e.g. a logo */
  children?: ReactNode;
  delay?: number;
  /** ms between letters */
  stagger?: number;
  /** fires just before the reveal finishes, to start what follows */
  onReveal?: () => void;
  /** ms before the end that onReveal fires */
  lead?: number;
  /** holds the reveal until true, e.g. until the intro ends */
  ready?: boolean;
};

const DURATION = 900;
// long texts skip the blur: blurring hundreds of letters at once drops frames
const LONG = 80;

const WORD = "inline-block whitespace-nowrap";
const CHAR =
  "inline-block translate-y-[0.25em] opacity-0 group-data-[blur=true]/title:blur-[8px] transition-[translate,opacity,filter] duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] delay-[calc(var(--d)+var(--i)*var(--s))] group-data-[shown=true]/title:translate-y-0 group-data-[shown=true]/title:opacity-100 group-data-[shown=true]/title:blur-none motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:blur-none motion-reduce:transition-none";

// splits text into letters, keeping HTML tags; a word stays unbreakable even across tags (e.g. "Market<span>?</span>")
const splitChars = (html: string) => {
  let count = 0;
  let out = "";
  let inWord = false;
  const open: string[] = []; // tags open at this point, reopened inside each new word

  const closeWord = () => {
    if (!inWord) return;
    out += open.map((tag) => `</${tag.match(/^<(\w+)/)?.[1]}>`).reverse().join("") + "</span>";
    inWord = false;
  };
  const openWord = () => {
    if (inWord) return;
    out += `<span data-word class="${WORD}">` + open.join("");
    inWord = true;
  };

  for (const part of html.split(/(<[^>]+>)/)) {
    if (!part) continue;
    if (part.startsWith("<")) {
      // block tags end the word and stay outside it
      if (/^<\/?(p|div|br|ul|ol|li|h[1-6])\b/i.test(part)) {
        closeWord();
        out += part;
        continue;
      }
      if (part.startsWith("</")) open.pop();
      else if (!part.endsWith("/>")) open.push(part);
      if (inWord) out += part;
      continue;
    }
    for (const token of part.split(/(\s+)/)) {
      if (!token) continue;
      if (/^\s+$/.test(token)) {
        closeWord();
        out += token;
        continue;
      }
      openWord();
      out += (token.match(/&[^;\s]+;|[\s\S]/gu) ?? [])
        .map((char) => `<span class="${CHAR}" style="--i:${count++}">${char}</span>`)
        .join("");
    }
  }
  closeWord();
  return { markup: { __html: out }, count };
};

export default function SectionTitle({ title, as: Tag = "h2", className, children, delay = 0, stagger = 22, onReveal, lead = 300, ready = true }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const shown = inView && ready;
  // memoized: a new markup object would make React rewrite the letters
  const { markup, count } = useMemo(() => splitChars(title), [title]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const total = delay + Math.max(count + (children ? 1 : 0) - 1, 0) * stagger + DURATION;
  useEffect(() => {
    if (!shown || !onReveal) return;
    const timer = window.setTimeout(onReveal, Math.max(total - lead, 0));
    return () => window.clearTimeout(timer);
  }, [shown, onReveal, total, lead]);

  return (
    <Tag
      ref={ref}
      data-shown={shown}
      data-blur={count <= LONG}
      style={{ "--d": `${delay}ms`, "--s": `${stagger}ms` } as CSSProperties}
      className={cn("group/title", className)}
    >
      <span dangerouslySetInnerHTML={markup} />
      {children && (
        <span className={CHAR} style={{ "--i": count } as CSSProperties}>
          {children}
        </span>
      )}
    </Tag>
  );
}
