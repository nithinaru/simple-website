import type { GetStaticProps } from "next";
import NextLink from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { LOOK, TextureFilters } from "@/components/options";
import { Toy } from "@/components/toys";
import { still } from "@/components/toys/use-frame";
import {
  GROUPS,
  PROJECTS_DESCRIPTION,
  PROJECTS_TITLE,
  SHOWN,
} from "@/utils/projects";

/*
 * the list. the selection box from the front page has let go of my name and
 * picks up whichever title you point at, and that project's toy runs beside
 * it. until you do, it goes round them by itself.
 */

type Box = { x: number; y: number; w: number; h: number };

export default function Projects() {
  const [slug, setSlug] = useState(SHOWN[0].slug);
  const [pointing, setPointing] = useState(false);
  const [box, setBox] = useState<Box | null>(null);
  const listRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    measure();
    // the font landing late changes how wide a title is, so watch them all
    const watch = new ResizeObserver(measure);
    const list = listRef.current;
    if (list) {
      watch.observe(list);
      for (const name of list.querySelectorAll(".row-name"))
        watch.observe(name);
    }
    return () => watch.disconnect();
  }, [measure]);

  // nobody's choosing, so it has a look round by itself
  useEffect(() => {
    if (pointing || still()) return;
    const timer = setInterval(() => {
      setSlug((now) => {
        const i = SHOWN.findIndex((p) => p.slug === now);
        return SHOWN[(i + 1) % SHOWN.length].slug;
      });
    }, 5200);
    return () => clearInterval(timer);
  }, [pointing]);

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
          <h1>projects</h1>
        </nav>
        {/* on a phone this sits between the crumbs and the list */}
        <div className="shelf-toy" aria-hidden="true">
          <div key={slug}>
            <Toy slug={slug} mini />
          </div>
        </div>
        <div
          ref={listRef}
          className="rows"
          data-pointing={pointing ? "" : undefined}
        >
          {GROUPS.map((g) => (
            <section key={g.id}>
              <h2>
                {g.title}
                {g.note ? <span className="quiet"> {g.note}</span> : null}
              </h2>
              <ul>
                {SHOWN.filter((p) => p.group === g.id).map((p) => (
                  <li
                    key={p.slug}
                    data-slug={p.slug}
                    data-on={p.slug === slug ? "" : undefined}
                  >
                    <span className="row-top">
                      <NextLink
                        className="row-name"
                        href={`/projects/${p.slug}`}
                        onPointerEnter={(e) => {
                          if (e.pointerType !== "mouse") return;
                          setSlug(p.slug);
                          setPointing(true);
                        }}
                        onPointerLeave={() => setPointing(false)}
                        onFocus={() => {
                          setSlug(p.slug);
                          setPointing(true);
                        }}
                        onBlur={() => setPointing(false)}
                      >
                        <span className="tx">{p.name}</span>
                      </NextLink>
                      <span className="row-date">
                        <span>{p.date}</span>
                        <span aria-hidden="true">Open</span>
                      </span>
                    </span>
                    <span className="row-line">{p.line}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          {box ? (
            <span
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
            </span>
          ) : null}
        </div>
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
