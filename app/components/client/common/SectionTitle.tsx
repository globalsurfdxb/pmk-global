"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  /** text or CMS HTML */
  title: string;
  as?: ElementType;
  className?: string;
  maxWidth?: CSSProperties["maxWidth"];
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
// longest wait for the web font before revealing anyway
const FONT_WAIT = 1000;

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

// letters in separate inline-blocks lose the font's kerning, so titles run wider than the same plain text (and Figma).
// measures the kerning of each letter pair and gives it back as a margin, in em so it scales with the title
const restoreKerning = (root: HTMLElement) => {
  const fonts = new Map<Element, string>();
  const fontOf = (char: HTMLElement) => {
    const parent = char.parentElement ?? root;
    let font = fonts.get(parent);
    if (font === undefined) {
      const { fontStyle, fontWeight, fontFamily, textTransform } = getComputedStyle(parent);
      font = `font-style:${fontStyle};font-weight:${fontWeight};font-family:${fontFamily};text-transform:${textTransform}`;
      fonts.set(parent, font);
    }
    return font;
  };

  const probe = document.createElement("span");
  probe.setAttribute("aria-hidden", "true");
  probe.style.cssText = "position:absolute;visibility:hidden;white-space:pre;font-size:100px;letter-spacing:0;font-variant-ligatures:none";
  const samples = new Map<string, HTMLElement>();
  const sample = (text: string, font: string) => {
    const key = font + text;
    let el = samples.get(key);
    if (!el) {
      el = document.createElement("span");
      el.style.cssText = `display:inline-block;${font}`;
      el.textContent = text;
      probe.append(el);
      samples.set(key, el);
    }
    return el;
  };
  const pair = (a: string, b: string, font: string) => [sample(a + b, font), sample(a, font), sample(b, font)];

  const chars = [...root.querySelectorAll<HTMLElement>("[style*='--i']")];
  const gaps = chars.slice(0, -1).flatMap((char, i) => {
    const next = chars[i + 1];
    const font = fontOf(char);
    if (font !== fontOf(next)) return [];
    const [a, b] = [char.textContent ?? "", next.textContent ?? ""];
    const word = char.closest("[data-word]");
    const nextWord = next.closest("[data-word]");
    if (word === nextWord) return [{ char, pairs: [pair(a, b, font)] }];
    // across a space the kerning goes before it, so a wrapped line still starts flush
    if (!nextWord || word?.nextElementSibling !== nextWord) return [];
    return [{ char, pairs: [pair(a, " ", font), pair(" ", b, font)] }];
  });

  root.append(probe);
  const width = (el: HTMLElement) => el.getBoundingClientRect().width;
  const kerning = gaps.map(({ pairs }) => pairs.reduce((sum, [ab, a, b]) => sum + width(ab) - width(a) - width(b), 0) / 100);
  probe.remove();

  gaps.forEach(({ char }, i) => {
    char.style.marginRight = `${kerning[i].toFixed(4)}em`;
  });
};

export default function SectionTitle({ title, as: Tag = "h2", className, maxWidth, children, delay = 0, stagger = 22, onReveal, lead = 300, ready = true }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [fontReady, setFontReady] = useState(false);
  const shown = inView && ready && fontReady;
  // memoized: a new markup object would make React rewrite the letters and drop their kerning
  const { markup, count } = useMemo(() => splitChars(title), [title]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let active = true;
    const timer = window.setTimeout(() => setFontReady(true), FONT_WAIT);
    const { fontStyle, fontWeight, fontFamily } = getComputedStyle(el);
    document.fonts
      .load(`${fontStyle} ${fontWeight} 16px ${fontFamily}`)
      .catch(() => {})
      .then(() => {
        if (!active) return;
        restoreKerning(el);
        setFontReady(true);
      });
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [markup]);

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
      style={{ maxWidth, "--d": `${delay}ms`, "--s": `${stagger}ms` } as CSSProperties}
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
