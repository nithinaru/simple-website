import type { GetStaticPaths, GetStaticProps } from "next";
import NextLink from "next/link";
import { useEffect, useRef } from "react";
import { LOOK, TextureFilters } from "@/components/options";
import { Post } from "@/components/post";
import { STORIES } from "@/components/stories";
import { Toy } from "@/components/toys";
import { useGrip } from "@/components/toys/use-frame";
import { labelLinks } from "@/utils/label-links";
import { SHOWN } from "@/utils/projects";

/* one project: the post if there was one, its toy, full size and
   working, then the story under it */
export default function ProjectPage({ slug }: { slug: string }) {
  const ref = useRef<HTMLElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  useGrip(pageRef);
  const index = SHOWN.findIndex((p) => p.slug === slug);
  const project = SHOWN[index];
  const Story = STORIES[slug];
  const next = SHOWN[(index + 1) % SHOWN.length];

  // biome-ignore lint/correctness/useExhaustiveDependencies: a new page has new links
  useEffect(() => {
    const measure = () => {
      if (!ref.current) return;
      labelLinks(ref.current);
      // here the chip has something better to say than how wide the name is
      const box = ref.current.querySelector<HTMLElement>(".name-box");
      if (box) box.dataset.size = project.size;
    };
    measure();
    document.fonts.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [slug]);

  return (
    <div
      ref={pageRef}
      className="v2 scrolls"
      data-stage="settled"
      data-marks="guide"
      style={LOOK}
    >
      <article className="story" ref={ref} key={slug}>
        <nav className="crumbs">
          <NextLink href="/">Nithin</NextLink>
          <span aria-hidden="true">/</span>
          <NextLink href="/projects">projects</NextLink>
        </nav>
        <header>
          <h1>
            <span className="name">
              <span className="tx">{project.name}</span>
              <span
                className="name-box"
                data-size={project.size}
                aria-hidden="true"
              >
                <i />
                <i />
                <i />
                <i />
              </span>
            </span>
          </h1>
          <p className="story-line">
            {project.line} <span className="quiet">{project.date}</span>
          </p>
        </header>
        {project.post ? <Post {...project.post} /> : null}
        <figure className="story-toy">
          <Toy slug={slug} />
          <figcaption>{project.hint}</figcaption>
        </figure>
        <div className="story-text">
          <Story />
          <p className="story-links">
            {project.live ? (
              <a
                className="lnk"
                href={project.live}
                target="_blank"
                rel="noreferrer"
              >
                <span className="lnk-t">{project.liveText ?? "Open it"}</span>
              </a>
            ) : null}
            {project.source ? (
              <a
                className="lnk"
                href={project.source}
                target="_blank"
                rel="noreferrer"
              >
                <span className="lnk-t">Source on GitHub</span>
              </a>
            ) : null}
          </p>
        </div>
        <NextLink className="story-next" href={`/projects/${next.slug}`}>
          <span className="next-toy" aria-hidden="true">
            <Toy slug={next.slug} mini />
          </span>
          <span>
            <span className="quiet">Next</span>
            <span className="tx">{next.name}</span>
            <span className="quiet">{next.line}</span>
          </span>
        </NextLink>
      </article>
      <TextureFilters />
    </div>
  );
}

export const getStaticPaths: GetStaticPaths = () => ({
  paths: SHOWN.map((p) => ({ params: { slug: p.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps = ({ params }) => {
  const project = SHOWN.find((p) => p.slug === params?.slug);
  if (!project) return { notFound: true };
  return {
    props: {
      slug: project.slug,
      meta: {
        title: `${project.name} by Nithin`,
        description: `${project.line}. ${project.date}.`,
      },
    },
  };
};
