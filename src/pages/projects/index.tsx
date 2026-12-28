import type { GetStaticProps } from "next";
import NextLink from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { LOOK, TextureFilters } from "@/components/options";
import { Toy } from "@/components/toys";
import { still } from "@/components/toys/use-frame";
import {
  type Group,
  PROJECTS_DESCRIPTION,
  PROJECTS_TITLE,
  SHOWN,
} from "@/utils/projects";

/*
 * the list. the selection box from the front page has let go of my name and
 * picks up whichever project you point at, and that project's toy runs beside
 * it. until you do, it goes round them by itself. the sentence at the top is
 * the filter: pick a phrase to see only those.
 */

type Box = { x: number; y: number; w: number; h: number };

export default function Projects() {
  const [group, setGroup] = useState<Group | null>(null);
  const [slug, setSlug] = useState(SHOWN[0].slug);
  const [pointing, setPointing] = useState(false);
  const [box, setBox] = useState<Box | null>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const rows = SHOWN.filter((p) => !group || p.group === group);

  const measure = useCallback(() => {
    const list = listRef.current;
    const name = list?.querySelector<HTMLElement>(
      `[data-slug="${slug}"] .row-name`,
    );
    if (!list || !name) return;
    const l = list.getBoundingClientRect();
    const n = name.getBoundingClientRect();
    setBox({ x: n.left - l.left, y: n.top - l.top, w: n.width, h: n.height });
  }, [slug]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: a new filter moves the rows
  useEffect(() => {
    measure();
    document.fonts.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure, group]);

  // nobody's choosing, so it has a look round by itself
  useEffect(() => {
    if (pointing || still()) return;
    const own = SHOWN.filter((p) => !group || p.group === group);
    const timer = setInterval(() => {
      setSlug((now) => {
        const i = own.findIndex((p) => p.slug === now);
        return own[(i + 1) % own.length].slug;
      });
    }, 5200);
    return () => clearInterval(timer);
  }, [pointing, group]);

  const pick = (to: Group) => {
    const wanted = group === to ? null : to;
    const change = () => {
      setGroup(wanted);
      const first = SHOWN.find((p) => !wanted || p.group === wanted);
      if (first) setSlug(first.slug);
    };
    // the rows that stay slide up to meet each other, where that's possible
    if (document.startViewTransition && !still())
      document.startViewTransition(() => flushSync(change));
    else change();
  };

  const phrase = (to: Group, text: string) => (
    <button
      type="button"
      className="pick"
      aria-pressed={group === to}
      onClick={() => pick(to)}
    >
      {text}
    </button>
  );

  return (
    <div
      className="v2 scrolls"
      data-stage="settled"
      data-marks="guide"
      style={LOOK}
    >
      <div className="shelf">
        <nav className="crumbs">
          <NextLink href="/">Nithin</NextLink>
          <span aria-hidden="true">/</span>
          <span>projects</span>
        </nav>
        <h1 className="shelf-intro">
          Things I {phrase("x", "posted on X")},{" "}
          {phrase("hackathon", "built at hackathons")} &{" "}
          {phrase("art", "made as art")}.
        </h1>
        {/* on a phone this sits between the sentence and the list */}
        <div className="shelf-toy" aria-hidden="true">
          <div key={slug}>
            <Toy slug={slug} mini />
          </div>
        </div>
        <ul
          ref={listRef}
          className="rows"
          data-pointing={pointing ? "" : undefined}
          onPointerLeave={() => setPointing(false)}
        >
          {rows.map((p) => (
            <li
              key={p.slug}
              data-slug={p.slug}
              data-on={p.slug === slug ? "" : undefined}
              style={{ viewTransitionName: `row-${p.slug}` }}
            >
              <NextLink
                href={`/projects/${p.slug}`}
                onPointerEnter={(e) => {
                  if (e.pointerType !== "mouse") return;
                  setSlug(p.slug);
                  setPointing(true);
                }}
                onFocus={() => {
                  setSlug(p.slug);
                  setPointing(true);
                }}
                onBlur={() => setPointing(false)}
              >
                <span className="row-top">
                  <span className="row-name tx">{p.name}</span>
                  <span className="row-date">
                    <span>{p.date}</span>
                    <span aria-hidden="true">Open</span>
                  </span>
                </span>
                <span className="row-line">{p.line}</span>
              </NextLink>
            </li>
          ))}
          {group ? null : (
            <li className="row-blank">
              <span className="row-name">the next one</span>
              <span className="row-line">Not made yet</span>
            </li>
          )}
          {box ? (
            <li
              className="shelf-box"
              aria-hidden="true"
              style={{
                transform: `translate(${box.x}px, ${box.y}px)`,
                width: box.w,
                height: box.h,
              }}
            >
              <i />
              <i />
              <i />
              <i />
            </li>
          ) : null}
        </ul>
      </div>
      <TextureFilters />
    </div>
  );
}

export const getStaticProps: GetStaticProps = () => ({
  props: {
    meta: { title: PROJECTS_TITLE, description: PROJECTS_DESCRIPTION },
  },
});
