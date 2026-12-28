import { at } from "@/components/story-bits";
import s from "./foundry.module.css";

/* the eight shops that are up now. strangers' handles are blacked out */
const SHOPS = [
  ["invoice-nudge-kit", "Invoice Nudge Kit", 19],
  ["builder-pulse", "Builder Pulse", 3],
  ["surgical-access-brief", "Surgical Access Brief", 5],
  ["robotics-agent-watch", "Robotics Agent Watch", 5],
  ["build-public-prompts", "Build-in-Public Prompts", 3],
  ["agent-tool-radar-4", "Agent Tool Radar", 5],
  ["builder-brief-4", "Builder Brief", 4],
  ["fan-loop-notes", "Fan Loop Notes", 4],
] as const;

export function Eight() {
  return (
    <figure className="wide">
      <ul className={s.shops}>
        {SHOPS.map(([slug, name, price]) => (
          <li key={slug}>
            {/* biome-ignore lint/performance/noImgElement: already sized for the page */}
            <img
              src={at(`foundry-shop-${slug}.webp`)}
              alt={`The front page of ${name}`}
              width={720}
              height={495}
              loading="lazy"
            />
            <span>
              {name}, ${price}
            </span>
          </li>
        ))}
      </ul>
      <figcaption>
        After. The eight live shops on 28 December 2026, with prices per month.
        The black bars are mine, over strangers&rsquo; usernames.
      </figcaption>
    </figure>
  );
}
