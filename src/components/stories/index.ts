import type { ComponentType } from "react";
import AnimationArchive from "./animation-archive";
import Bara from "./bara";
import Celestial from "./celestial";
import DbCooper from "./db-cooper";
import Etch from "./etch";
import Foundry from "./foundry";
import GoodCompany from "./good-company";
import Healthflow from "./healthflow";
import InGodsCountry from "./in-gods-country";
import JewelCity from "./jewel-city";
import Lidcordion from "./lidcordion";
import LostHouse from "./lost-house";
import Lumen from "./lumen";
import ModelPicker from "./model-picker";
import OrdinaryDays from "./ordinary-days";
import PlayerTwo from "./player-two";
import Popper from "./popper";
import Prelude from "./prelude";
import Prompt2pump from "./prompt2pump";
import Scrutineer from "./scrutineer";
import Terran from "./terran";
import Therapeuo from "./therapeuo";
import Truffle from "./truffle";
import TwentySquares from "./twenty-squares";
import Weaver from "./weaver";
import WishYouWereHere from "./wish-you-were-here";

/* what each project's page says, one file each */
export const STORIES: Record<string, ComponentType> = {
  truffle: Truffle,
  popper: Popper,
  prelude: Prelude,
  "wish-you-were-here": WishYouWereHere,
  lidcordion: Lidcordion,
  "db-cooper": DbCooper,
  "lost-house": LostHouse,
  "jewel-city": JewelCity,
  bara: Bara,
  weaver: Weaver,
  "player-two": PlayerTwo,
  prompt2pump: Prompt2pump,
  scrutineer: Scrutineer,
  foundry: Foundry,
  lumen: Lumen,
  healthflow: Healthflow,
  "good-company": GoodCompany,
  terran: Terran,
  "twenty-squares": TwentySquares,
  "in-gods-country": InGodsCountry,
  etch: Etch,
  celestial: Celestial,
  "ordinary-days": OrdinaryDays,
  "model-picker": ModelPicker,
  therapeuo: Therapeuo,
  "animation-archive": AnimationArchive,
};
