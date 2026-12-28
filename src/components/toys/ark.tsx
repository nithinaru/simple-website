import { type CSSProperties, useEffect, useRef, useState } from "react";
import s from "@/components/stories/animation-archive.module.css";
import { at } from "@/components/story-bits";
import { still, useFrame } from "./use-frame";

/*
 * ark: the wall, small. pick a key and all 100 films fly into blocks, one line
 * from each block down to its mark in the tray. the films, the keys and the
 * timings are the site's own.
 */

// title | maker | year | place | colour, material and place blocks | hue
const FILMS = `The Metamorphosis of Mr. Samsa|Caroline Leaf|1977|Canada|121|26
Johannesburg, 2nd Greatest City After Paris|William Kentridge|1989|South Africa|507|284
Musical Poster No. 1|Len Lye|1940|United Kingdom|434|174
Hedgehog in the Fog|Yuri Norstein|1975|Soviet Union|417|187
The Idea|Berthold Bartosch|1932|France|610|260
Hunger|Peter Foldès|1974|Canada|101|22
Chromophobia|Raoul Servais|1966|Belgium|407|165
Mine|William Kentridge|1991|South Africa|607|214
Night on Bald Mountain|Alexander Alexeieff|1933|France|620|0
A Short Vision|Peter Foldes|1956|United Kingdom|104|18
Divine Fate|Ishu Patel|1993|Canada|401|166
Belladonna of Sadness|Eiichi Yamamoto|1973|Japan|505|342
The Adventures of Prince Achmed|Lotte Reiniger|1926|Germany|417|212
The Golden Cockerel|Alexander Ptushko|1976|Soviet Union|107|29
Monument|William Kentridge|1990|South Africa|207|42
Nowhere|Simone Massi|2023|Italy|607|0
Tragic Story with Happy Ending|Regina Pessoa|2007|Portugal|607|0
The Old Man and the Sea|Aleksandr Petrov|1999|Canada|621|4
Son of the White Mare|Marcell Jankovics|1981|Hungary|402|221
Canto XXVI of Dante’s Inferno|Manfredo Manfredi|1997|Italy|227|49
Picture In Your Mind|Philip Stapp|1948|United States|403|165
Feeling from Mountain and Water|Shanghai Animation Film Studio|1988|China|606|107
The Hole|John Hubley|1964|United States|603|216
Dream of a Snowy Night|Noburô Ôfuji|1947|Japan|615|0
Fantastic Planet|René Laloux|1973|France|410|165
Bubble Bath|György Kovásznai|1981|Hungary|102|28
The Star of Bethlehem|Lotte Reiniger|1950|United Kingdom|014|12
Joy Street|Suzan Pitt|1995|United States|503|253
Tender Game|Faith Hubley|1958|United States|603|45
Pulcinella|Giulio Gianini|1973|Italy|417|226
The Cowboy’s Flute|Te Wei|1963|China|106|37
The Snails|René Laloux|1966|France|100|33
Asparagus|Suzan Pitt|1979|United States|403|203
Tusalava|Len Lye|1929|United States|603|300
Adam 2|Jan Lenica|1968|Poland|617|206
Inaka Isha|Koji Yamamura|2007|Japan|605|111
Son of the White Horse|Gyula Macskássy|1981|Hungary|402|235
Nezha Conquers the Dragon King|Wang Shuchen|1979|China|006|9
Castle of Cards|Giulio Gianini|1964|Italy|017|15
The Hangman|Les Goldman|1964|United States|603|24
Wavelengths|Gyorgy Kovasznai|1971|Hungary|522|241
Song of the Miraculous Hind|Marcell Jankovics|2002|Hungary|202|43
Princes and Princesses|Michel Ocelot|2000|France|210|53
Panic|Sandor Reisenbuchler|1983|Hungary|012|1
Yellow Submarine|George Dunning|1968|United Kingdom|204|47
Ten Minutes of Mozart|Lotte Reiniger|1930|Germany|617|165
The Nine-Colored Deer|Shanghai Animation Film Studio|1981|China|006|8
Alice in Wonderland 2|||Soviet Union|507|321
Typhus Patients|Vatroslav Mimica|1963|Yugoslavia|217|45
The King and the Mockingbird|Paul Grimault|1980|France|000|5
Memory of the Summer of ’74|Gyorgy Kovasznai|1974|Hungary|022|356
Oh! Yoko!|Keiichi Tanaami|1973|Japan|005|4
Black Cat|Keiichi Tanaami|1972|Japan|015|355
Metamorphoses|Gyorgy Kovasznai|1965|Hungary|222|46
The Paladins of France|Emanuele Luzzati|1961|Italy|217|68
The Inspector Is Back!|Vatroslav Mimica|1959|Yugoslavia|617|14
The Dancing Shepherdess|Michel Ocelot|1992|France|410|209
The Dream of a Ridiculous Man|Aleksandr Petrov|1992|Soviet Union|127|30
Edge of Alchemy|Stacey Steers|2017|United States|613|270
Panic|Sándor Reisenbüchler|1979|Hungary|012|349
The Kidnapping of the Sun and the Moon|Sandor Reisenbuchler|1968|Hungary|012|17
The Secret of Kells|Tomm Moore|2009|Ireland|107|26
Afterlife|Ishu Patel|1978|Canada|021|14
Monologue|Gyorgy Kovasznai|1963|Hungary|512|240
The Young Lady and the Cellist|Jean-François Laguionie|1965|France|400|205
The Monkey King|Wan Guchan|1961|China|406|215
The Red Turtle|Michael Dudok de Wit|2016|France|100|29
Night Lights|Saori Shiroki|2005|Japan|025|15
The Deer’s Bell|Shanghai Animation Film Studio|1982|China|006|354
Flower Storm|Ali Akbar Sadeghi|1972|Iran|617|212
Begone Dull Care|Norman McLaren|1949|Canada|031|350
The Man Who Planted Trees|Frédéric Back|1987|Canada|201|54
Landscape|Jan Lenica|1975|Poland|617|76
Colour Flight|Len Lye|1938|United States|233|45
The Crabs|Václav Mergl|1976|Czechoslovakia|417|207
Noise|Keiichi Tanaami|2006|Japan|535|344
Mt. Head|Koji Yamamura|2002|Japan|205|50
The Joy of Living|Anthony Gross|1934|France|600|0
The Creation of Birds|Frédéric Back|1972|Canada|001|16
A Windy Day|John Hubley|1968|United States|203|58
Where Is Mama?|Shanghai Animation Film Studio|1960|China|406|208
Memories of War|Pierre Hebert|1982|Canada|431|231
Polish Non-Camera Newsreel No. 6|Julian Jozef Antonisz|1983|Poland|337|150
All Nothing|Frédéric Back|1978|Canada|001|1
Twirligig|Norman McLaren|1952|Canada|531|237
A Colour Box|Len Lye|1935|United Kingdom|234|61
Affairs of the Art|Joanna Quinn|2021|United Kingdom|604|54
Ali Baba|Emanuel Luzzati|1971|Italy|417|235
Sophie’s Place|Larry Jordan|1986|United States|113|41
A Christmas Carol|Richard Williams|1971|United Kingdom|104|21
Prologue|Richard Williams|2015|United Kingdom|404|186
Prologue|Richard Williams|1971|United Kingdom|604|44
Prometheus|Vlado Kristl|1966|West Germany|017|3
High and Heimkiller|H.R. Giger|1967|Switzerland|607|270
Piotr Dumala’s Hand Drawn Animation|Piotr Dumala|2000|Poland|127|27
Persepolis|Marjane Satrapi|2007|France|600|68
Boy and the World|Alê Abreu|2013|Brazil|207|77
Fear(s) of the Dark|Blutch|2007|France|600|27
Jump In Fire (after Eadweard Muybridge)|Stas Korolov|2025|Israel|017|359
The Diagram|Daniel Szczechura|1966|Poland|607|0`
  .split("\n")
  .map((line, i) => {
    const [title, maker, year, place, set, hue] = line.split("|");
    return { i, title, maker, year: Number(year), place, set, hue: +hue };
  });

type Film = (typeof FILMS)[number];
type Key = "wall" | "colour" | "year" | "material" | "place";
type Group = { name: string; short: string; films: Film[] };

const KEYS: readonly Key[] = ["wall", "colour", "year", "material", "place"];
const SWATCH = [
  "#e8231a",
  "#c9640f",
  "#b9e632",
  "#1d9a5b",
  "#2f7fc4",
  "#0a0fc0",
  "#cfccc6",
];
const NAMES = {
  colour: "Red,Orange,Yellow,Green,Blue,Violet,Black & white|B&W",
  material: "Drawn,Cut-out,Sand & paint|Sand,On film|Film",
  place:
    "France|FR,Canada|CA,Hungary|HU,United States|US,United Kingdom|UK,Japan|JP,China|CN,Elsewhere|Else",
};

const sorted = (key: "colour" | "material" | "place", digit: number) =>
  NAMES[key].split(",").map((n, i): Group => {
    const [name, short = name] = n.split("|");
    const films = FILMS.filter((f) => f.set[digit] === String(i));
    if (key === "colour") films.sort((a, b) => a.hue - b.hue);
    return { name, short, films };
  });

const GROUPS: Record<Key, Group[]> = {
  wall: [],
  colour: sorted("colour", 0),
  material: sorted("material", 1),
  place: sorted("place", 2),
  // one film has no year, so it sits this one out
  year: Array.from({ length: 11 }, (_, i) => ({
    name: `${1920 + i * 10}s`,
    short: `${String((20 + i * 10) % 100).padStart(2, "0")}s`,
    films: FILMS.filter((f) => Math.floor(f.year / 10) === 192 + i),
  })),
};

/* ---- the wall: everything's a different size, nothing overlaps ---- */

const SHAPE = 106 / 144;
// these get the most room, so they've got a sharper sheet of their own
const BIG = [3, 13, 18, 27, 44, 49, 42, 36, 10, 46, 73, 61];

type Cell = [x: number, y: number, span: number];

const pack = (cols: number): Cell[] => {
  const rows = 288 / cols;
  const rest = FILMS.map((f) => f.i).filter((i) => !BIG.includes(i));
  const order = [...BIG, ...rest];
  const span = (n: number) => (n < 5 ? 4 : n < 12 ? 3 : n < 31 ? 2 : 1);
  for (let seed = 7; ; seed += 1) {
    let r = seed * 7919;
    const rand = () => {
      r = (r * 48271) % 2147483647;
      return r / 2147483647;
    };
    const full = new Set<number>();
    const out: Cell[] = [];
    const placed = order.every((film, n) => {
      const w = span(n);
      const free: [number, number][] = [];
      for (let y = 0; y + w <= rows; y++)
        for (let x = 0; x + w <= cols; x++) {
          let ok = true;
          for (let k = 0; k < w * w && ok; k++)
            ok = !full.has((y + Math.floor(k / w)) * cols + x + (k % w));
          if (ok) free.push([x, y]);
        }
      if (!free.length) return false;
      const [x, y] = free[Math.floor(rand() * free.length)];
      for (let k = 0; k < w * w; k++)
        full.add((y + Math.floor(k / w)) * cols + x + (k % w));
      out[film] = [x, y, w];
      return true;
    });
    if (placed) return out;
  }
};
const packed = new Map<number, Cell[]>();
const wall = (cols: number) => {
  const have = packed.get(cols) ?? pack(cols);
  packed.set(cols, have);
  return have;
};

type Spot = { x: number; y: number; w: number };
type Block = { x: number; top: number; w: number };
type Hung = { spots: (Spot | undefined)[]; blocks: Block[] };

const hangWall = (w: number, h: number): Hung => {
  const cols = w / h > 0.95 ? 18 : 12;
  const rows = 288 / cols;
  const cell = Math.max(w / cols, h / (rows * SHAPE));
  const left = (w - cell * cols) / 2;
  const top = (h - cell * SHAPE * rows) / 2;
  return {
    blocks: [],
    spots: wall(cols).map(([x, y, span]) => ({
      x: left + x * cell + 1.5,
      y: top + y * cell * SHAPE + 1.5,
      w: span * cell - 3,
    })),
  };
};

/** every group a block on one floor, in tray order, so no line crosses another */
const hangBlocks = (
  groups: Group[],
  w: number,
  room: number,
  floor: number,
): Hung => {
  const gap = w < 480 ? 2 : 3;
  const apart = Math.min(16, (w * 0.16) / groups.length);
  for (let t = 58; ; t--) {
    const h = t * SHAPE;
    const rows = Math.max(1, Math.floor((room + gap) / (h + gap)));
    const cols = groups.map((g) => Math.ceil(g.films.length / rows));
    const total =
      cols.reduce((sum, c) => sum + c * (t + gap) - gap, 0) +
      apart * (groups.length - 1);
    if (total > w - 24 && t > 6) continue;
    let x = (w - total) / 2;
    const spots: Hung["spots"] = [];
    const blocks = groups.map((g, b) => {
      const c = cols[b];
      g.films.forEach((f, i) => {
        spots[f.i] = {
          x: x + (i % c) * (t + gap),
          y: floor - (Math.floor(i / c) + 1) * (h + gap) + gap,
          w: t,
        };
      });
      const width = c * (t + gap) - gap;
      const up = Math.ceil(g.films.length / c) * (h + gap) - gap;
      const block = { x, top: floor - up, w: width };
      x += width + apart;
      return block;
    });
    return { spots, blocks };
  }
};

/** just the films in one block, as big as they'll go */
const hangOne = (films: Film[], w: number, top: number, room: number): Hung => {
  for (let t = 150; ; t--) {
    const cols = Math.floor((w - 24 + 5) / (t + 5));
    const rows = Math.ceil(films.length / cols);
    if (rows * (t * SHAPE + 5) > room && t > 12) continue;
    const used = Math.min(cols, films.length);
    const left = (w - used * (t + 5) + 5) / 2;
    const spots: Hung["spots"] = [];
    films.forEach((f, i) => {
      spots[f.i] = {
        x: left + (i % cols) * (t + 5),
        y: top + Math.floor(i / cols) * (t * SHAPE + 5),
        w: t,
      };
    });
    return { spots, blocks: [] };
  }
};

/* ---- pictures of things ---- */

const sheet = (i: number): CSSProperties => {
  const big = BIG.indexOf(i);
  const [n, across, down, file] =
    big < 0 ? [i, 10, 10, "ark-films.webp"] : [big, 4, 3, "ark-films-big.webp"];
  return {
    backgroundImage: `url(${at(file)})`,
    backgroundSize: `${across * 100}% ${down * 100}%`,
    backgroundPosition: `${((n % across) / (across - 1)) * 100}% ${(Math.floor(n / across) / (down - 1)) * 100}%`,
  };
};

function Icon({ kind }: { kind: Key }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {kind === "wall" ? (
        <path d="M3 5h9v8H3zM14.5 5H21v5h-6.500zM14.5 12.500H21V19h-6.500zM3 15.500h9V19H3z" />
      ) : kind === "colour" ? (
        <g stroke="none">
          {["#c8452f", "#e39a3b", "#c3c65a", "#3f9a8c", "#4a6fd0"].map(
            (c, i) => (
              <rect
                key={c}
                x={3 + i * 3.6}
                y="5"
                width="3.6"
                height="14"
                fill={c}
              />
            ),
          )}
        </g>
      ) : kind === "year" ? (
        <path d="M4 19v-4M8 19v-7M12 19V5M16 19v-9M20 19v-5" />
      ) : kind === "material" ? (
        <path d="M4 20c3 0 4.5-1 4.5-3.200a2.3 2.3 0 0 0-4.5 0c0 1.2-.4 2.2-1 2.700M8 15 19 4l1.5 1.5-11 11" />
      ) : (
        <path d="M3.5 12a8.5 8.5 0 1 0 17 0a8.5 8.5 0 1 0-17 0h17M12 3.500c5 5 5 12 0 17M12 3.500c-5 5-5 12 0 17" />
      )}
    </svg>
  );
}

function Mark({ of, n, most }: { of: Key; n: number; most: number }) {
  const g = GROUPS[of][n];
  if (of === "year")
    return (
      <i
        className={s.bar}
        style={{ height: `${12 + (g.films.length / most) * 52}%` }}
      />
    );
  if (of === "colour")
    return <i className={s.dot} style={{ background: SWATCH[n] }} />;
  return <i className={s.pic} style={sheet(g.films[0].i)} />;
}

type Thread = { id: string; d: string; from: number; to: number };

function Threads({
  lines,
  on,
  back,
  tray,
  floor,
}: {
  lines: Thread[];
  on?: number | null;
  back?: boolean;
  tray: number;
  floor: number;
}) {
  const mid = (lines.length - 1) / 2;
  return (
    <g className={back ? s.back : s.out}>
      {lines.map((l, i) => (
        <g
          key={l.id}
          data-on={on === i ? "" : undefined}
          style={
            { "--wait": `${540 + Math.abs(i - mid) * 18}ms` } as CSSProperties
          }
        >
          <path d={l.d} pathLength="1" />
          <circle cx={l.from} cy={tray} r="2.2" />
          <circle cx={l.to} cy={floor} r="2.2" />
        </g>
      ))}
    </g>
  );
}

const TOUR: readonly Key[] = ["year", "colour", "place", "material", "wall"];
const REST = 1.5;
const EACH = 4.6;

export function Ark({ mini }: { mini?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ w: 0, h: 0 });
  const [key, setKey] = useState<Key>("wall");
  const [open, setOpen] = useState<number | null>(null);
  const [over, setOver] = useState<number | null>(null);
  const [film, setFilm] = useState<number | null>(null);
  // the lines that were up a moment ago, on their way back into the tray
  const [old, setOld] = useState<{ n: number; lines: Thread[] }>({
    n: 0,
    lines: [],
  });
  const yours = useRef(false);
  const clock = useRef(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const seen = new ResizeObserver(() =>
      setBox({ w: el.clientWidth, h: el.clientHeight }),
    );
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

  const { w, h } = box;
  const small = h < 320;
  const narrow = w < 480;
  const groups = GROUPS[key];
  // from the bottom: the keys, the tray, the lines, the floor, the blocks
  const tray = h - (small ? 34 : 112);
  const floor = tray - (small ? 44 : 78);
  const head = small ? 22 : narrow ? 104 : 96;
  const hung = !w
    ? null
    : key === "wall"
      ? hangWall(w, h)
      : open !== null
        ? hangOne(groups[open].films, w, head - 8, tray - head)
        : hangBlocks(groups, w, floor - head - (small ? 0 : 26), floor);
  const pitch = Math.min(
    small ? 17 : 34,
    (w - 44) / Math.max(1, groups.length),
  );
  const markX = (i: number) => w / 2 + (i - (groups.length - 1) / 2) * pitch;
  const lines =
    hung?.blocks.map((b, i): Thread => {
      const from = markX(i);
      const to = b.x + b.w / 2;
      const k = (tray - floor - 4) * 0.55;
      return {
        id: `${key}-${i}`,
        from,
        to,
        d: `M${from} ${tray}C${from} ${tray - k} ${to} ${floor + 4 + k} ${to} ${floor + 4}`,
      };
    }) ?? [];

  const go = (to: Key, block: number | null = null) => {
    if (lines.length) setOld({ n: old.n + 1, lines });
    setKey(to);
    setOpen(block);
    setOver(null);
    setFilm(null);
  };
  const take = () => {
    if (!yours.current) setOver(null);
    yours.current = true;
  };

  // until you touch it, it goes round the keys by itself
  useFrame(ref, (dt) => {
    if (yours.current) return;
    if (still()) {
      if (key === "wall") go("year");
      return;
    }
    clock.current += dt;
    const t = clock.current - REST;
    if (t < 0) return;
    const now = TOUR[Math.floor(t / EACH) % TOUR.length];
    if (now !== key) {
      go(now);
      return;
    }
    // once it's landed, walk along the blocks
    const walk = Math.floor((((t % EACH) - 1.1) / 3.2) * groups.length);
    const next = groups[walk] ? walk : null;
    if (next !== over) setOver(next);
  });

  const on = open ?? over;
  const most = Math.max(1, ...groups.map((g) => g.films.length));
  const total = groups.reduce((sum, g) => sum + g.films.length, 0);
  const seen = film === null ? null : FILMS[film];
  const hint =
    open !== null
      ? "Press it again to go back"
      : over !== null
        ? `${groups[over].name}, ${groups[over].films.length} of ${total} films`
        : `${groups.length} ${key === "year" ? "decades" : key === "colour" ? "colours" : `${key}s`}, point at one`;

  const pointed = (el: Element | null) => {
    const tile = el?.closest<HTMLElement>("[data-film]")?.dataset.film;
    const mark = el?.closest<HTMLElement>("[data-mark]")?.dataset.mark;
    const f = tile === undefined ? null : Number(tile);
    setFilm(f);
    const b =
      f === null ? -1 : groups.findIndex((g) => g.films.includes(FILMS[f]));
    setOver(mark !== undefined ? Number(mark) : b < 0 ? null : b);
  };

  const stage = (
    // biome-ignore lint/a11y/noStaticElementInteractions: the tray does the same from the keyboard
    <div
      ref={ref}
      className={s.stage}
      data-mini={mini ? "" : undefined}
      data-small={small ? "" : undefined}
      data-key={key}
      onPointerDown={
        mini
          ? undefined
          : (e) => {
              take();
              pointed(e.target as Element);
            }
      }
      onPointerMove={
        mini
          ? undefined
          : (e) => {
              take();
              pointed(document.elementFromPoint(e.clientX, e.clientY));
            }
      }
      onPointerLeave={
        mini
          ? undefined
          : // a finger always leaves. keep what it was on
            (e) => e.pointerType === "mouse" && pointed(null)
      }
      onKeyDown={
        mini
          ? undefined
          : (e) => {
              take();
              if (e.key !== "Escape") return;
              if (open !== null) go(key);
              else if (key !== "wall") go("wall");
            }
      }
      onClick={
        mini
          ? undefined
          : (e) => {
              const tile = (e.target as Element).closest<HTMLElement>(
                "[data-film]",
              );
              if (!tile || key === "wall" || open !== null) return;
              const f = FILMS[Number(tile.dataset.film)];
              go(
                key,
                groups.findIndex((g) => g.films.includes(f)),
              );
            }
      }
    >
      {hung
        ? FILMS.map((f) => {
            const spot = hung.spots[f.i];
            const mine = groups[on ?? -1]?.films.includes(f);
            const at = spot ?? { x: w / 2 - 10, y: floor - 60, w: 20 };
            const up = film === f.i && key !== "wall" && open === null;
            const zoom = up ? 1.9 : film === f.i ? 1.04 : 1;
            const wide = at.w * zoom;
            const x = at.x - (wide - at.w) / 2;
            const y = at.y - ((wide - at.w) * SHAPE) / 2;
            return (
              <i
                key={f.i}
                className={s.tile}
                data-film={spot ? f.i : undefined}
                data-up={film === f.i ? "" : undefined}
                data-dim={
                  on !== null && open === null && !mine ? "" : undefined
                }
                data-gone={spot ? undefined : ""}
                style={{
                  ...sheet(f.i),
                  transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${(wide / 144).toFixed(4)})`,
                }}
              />
            );
          })
        : null}
      {hung ? (
        <svg className={s.threads} aria-hidden="true">
          {old.lines.length ? (
            <Threads
              key={`old-${old.n}`}
              lines={old.lines}
              back
              tray={tray}
              floor={floor + 4}
            />
          ) : null}
          <Threads
            key={`${key}-${open}-${old.n}`}
            lines={lines}
            on={on}
            tray={tray}
            floor={floor + 4}
          />
          {over !== null && hung.blocks[over] ? (
            <rect
              className={s.ring}
              x={hung.blocks[over].x - 4}
              y={hung.blocks[over].top - 4}
              width={hung.blocks[over].w + 8}
              height={floor - hung.blocks[over].top + 8}
            />
          ) : null}
        </svg>
      ) : null}
      {small || !hung
        ? null
        : hung.blocks.map((b, i) => {
            const g = groups[i];
            const room = b.w + 12;
            const name =
              g.name.length * 8 < room
                ? g.name
                : g.short.length * 8 < room + 2
                  ? g.short
                  : "";
            return (
              <span
                key={`${key}-${g.name}`}
                className={s.label}
                data-on={over === i ? "" : undefined}
                style={{ left: b.x, top: b.top - 36 }}
              >
                <b>{g.films.length}</b>
                {name}
              </span>
            );
          })}
      {small ? null : (
        <div className={s.title} data-off={key === "wall" ? "" : undefined}>
          <p>
            {key === "wall"
              ? "Ark"
              : open !== null
                ? groups[open].name
                : `By ${key}`}
            <b>{open !== null ? groups[open].films.length : total || ""}</b>
          </p>
          <span>{key === "wall" ? "" : hint}</span>
        </div>
      )}
      {hung && key !== "wall" ? (
        <div
          key={key}
          className={s.tray}
          style={{
            top: tray,
            width: groups.length * pitch + (small ? 12 : 24),
          }}
        >
          {groups.map((g, i) =>
            mini ? (
              <span key={g.name} data-on={on === i ? "" : undefined}>
                <Mark of={key} n={i} most={most} />
              </span>
            ) : (
              <button
                key={g.name}
                type="button"
                data-mark={i}
                data-on={on === i ? "" : undefined}
                aria-pressed={open === i}
                aria-label={`${g.name}, ${g.films.length} films`}
                onFocus={() => setOver(i)}
                onBlur={() => setOver(null)}
                onClick={() => go(key, open === i ? null : i)}
              >
                <Mark of={key} n={i} most={most} />
              </button>
            ),
          )}
        </div>
      ) : null}
      {small ? null : (
        <div className={s.keys}>
          {KEYS.map((k) =>
            mini ? (
              <span key={k} data-on={k === key ? "" : undefined}>
                <Icon kind={k} />
              </span>
            ) : (
              <button
                key={k}
                type="button"
                aria-pressed={k === key}
                aria-label={k === "wall" ? "The whole wall" : `By ${k}`}
                onClick={() => go(k)}
              >
                <Icon kind={k} />
              </button>
            ),
          )}
        </div>
      )}
    </div>
  );
  if (mini) return stage;
  return (
    <div className={s.ark}>
      {stage}
      <p className={s.credit} aria-live="polite">
        {seen ? (
          <>
            <em>{seen.title}</em>
            {[seen.maker, seen.place, seen.year || null]
              .filter(Boolean)
              .map((x) => `, ${x}`)
              .join("")}
          </>
        ) : (
          "Point at any frame to see whose it is."
        )}
      </p>
    </div>
  );
}
