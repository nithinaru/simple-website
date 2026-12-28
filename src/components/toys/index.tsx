import { Apart } from "./apart";
import { Beams } from "./beams";
import { Call } from "./call";
import { Car } from "./car";
import { City } from "./city";
import { Cooper } from "./cooper";
import { Film } from "./film";
import { Globe } from "./globe";
import { type Layer, Layers } from "./layers";
import { Lid } from "./lid";
import { Matches } from "./matches";
import { Mirror } from "./mirror";
import { Page } from "./page";
import { Rig } from "./rig";
import { Road } from "./road";
import { Shops } from "./shops";
import { Table } from "./table";
import { Tape } from "./tape";
import { Web } from "./web";

const FOREST: readonly Layer[] = [
  {
    src: "/images/projects/lidar-1.webp",
    alt: "The forest from the air: nothing but trees",
    label: "the forest",
  },
  {
    src: "/images/projects/lidar-2.webp",
    alt: "The same spot in the laser scan, crossed by thin lines of stone wall",
    label: "no trees",
  },
  {
    src: "/images/projects/lidar-3.webp",
    alt: "Closer in: a small dark square pit between the walls",
    label: "closer",
  },
  {
    src: "/images/projects/lidar-4.webp",
    alt: "The same spot on an 1892 map",
    label: "1892",
  },
];

/**
 * one toy for each project. small and running by itself beside the list
 * (`mini`), full size and in your hands at the top of the project's page.
 */
export function Toy({ slug, mini }: { slug: string; mini?: boolean }) {
  switch (slug) {
    case "lidcordion":
      return <Lid mini={mini} />;
    case "db-cooper":
      return <Cooper mini={mini} />;
    case "lost-house":
      return (
        <Layers layers={FOREST} ratio="1" mini={mini} start={mini ? 0 : 0.5} />
      );
    case "jewel-city":
      return <City mini={mini} />;
    case "bara":
      return <Apart mini={mini} />;
    case "weaver":
      return <Web mini={mini} />;
    case "player-two":
      return <Mirror mini={mini} />;
    case "prompt2pump":
      return <Matches mini={mini} />;
    case "scrutineer":
      return <Car mini={mini} />;
    case "foundry":
      return <Shops mini={mini} />;
    case "lumen":
      return <Page mini={mini} />;
    case "healthflow":
      return <Call mini={mini} />;
    case "terran":
      return <Rig mini={mini} />;
    case "twenty-squares":
      return <Tape mini={mini} />;
    case "in-gods-country":
      return <Road mini={mini} />;
    case "good-company":
      return <Table mini={mini} />;
    case "etch":
      return <Beams mini={mini} />;
    case "celestial":
      return <Globe mini={mini} />;
    case "ordinary-days":
      return <Film mini={mini} />;
    default:
      return null;
  }
}
