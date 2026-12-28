import { Apart } from "./apart";
import { Ark } from "./ark";
import { Call } from "./call";
import { Chart } from "./chart";
import { Cooper } from "./cooper";
import { Copycat } from "./copycat";
import { Film } from "./film";
import { Globe } from "./globe";
import { House } from "./house";
import { type Layer, Layers } from "./layers";
import { Lid } from "./lid";
import { Loop } from "./loop";
import { Opening } from "./opening";
import { Page } from "./page";
import { Picker } from "./picker";
import { Prove } from "./prove";
import { Reel } from "./reel";
import { Rig } from "./rig";
import { Ring } from "./ring";
import { Shops } from "./shops";
import { Signature } from "./signature";
import { Spin } from "./spin";
import { Split } from "./split";
import { Table } from "./table";
import { Tape } from "./tape";
import { Therapeuo } from "./therapeuo";
import { Web } from "./web";

const FOREST: readonly [Layer, Layer, Layer] = [
  {
    src: "/images/projects/lidar-1.webp",
    alt: "The forest from the air: nothing but trees",
    label: "The forest",
  },
  {
    src: "/images/projects/lidar-2.webp",
    alt: "The same spot in the laser scan, crossed by thin lines of stone wall",
    label: "No trees",
  },
  {
    src: "/images/projects/lidar-3.webp",
    alt: "Closer in: a small dark square pit between the walls",
    label: "Closer",
  },
];

/**
 * one toy for each project. small and running by itself beside the list
 * (`mini`), full size and in your hands at the top of the project's page.
 */
export function Toy({ slug, mini }: { slug: string; mini?: boolean }) {
  switch (slug) {
    case "truffle":
      return <Split mini={mini} />;
    case "popper":
      return <Prove mini={mini} />;
    case "animation-archive":
      return <Ark mini={mini} />;
    case "therapeuo":
      return <Therapeuo mini={mini} />;
    case "model-picker":
      return <Picker mini={mini} />;
    case "prelude":
      return <Chart mini={mini} />;
    case "wish-you-were-here":
      return <House mini={mini} />;
    case "lidcordion":
      return mini ? (
        <Reel
          file="lidcordion.mp4"
          w={400}
          h={500}
          alt="Hands pumping a MacBook's lid like an accordion"
        />
      ) : (
        <Lid />
      );
    case "db-cooper":
      return <Cooper mini={mini} />;
    case "lost-house":
      return (
        <Layers layers={FOREST} ratio="1" mini={mini} start={mini ? 0 : 0.5} />
      );
    case "jewel-city":
      return mini ? (
        <Reel
          file="jewel-city-orbit.mp4"
          w={720}
          h={450}
          alt="Circling the rebuilt Tower of Jewels"
        />
      ) : (
        <Spin />
      );
    case "bara":
      return <Apart mini={mini} />;
    case "weaver":
      return <Web mini={mini} />;
    case "player-two":
      return <Copycat mini={mini} />;
    case "prompt2pump":
      return <Signature mini={mini} />;
    case "scrutineer":
      return <Loop mini={mini} />;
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
      return <Opening mini={mini} />;
    case "good-company":
      return <Table mini={mini} />;
    case "etch":
      return mini ? (
        <Reel
          file="etch-waveform.mp4"
          w={640}
          h={360}
          alt="Rings of laser light rippling with a song"
        />
      ) : (
        <Ring />
      );
    case "celestial":
      return <Globe mini={mini} />;
    case "ordinary-days":
      return <Film mini={mini} />;
    default:
      return null;
  }
}
