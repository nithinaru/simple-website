import { Bars, Entry, Facts, Versions } from "@/components/notebook";
import { Out, Pic } from "@/components/story-bits";
import { BeTheRobot, Claims, Lab, Loops } from "./terran-parts";

export default function Story() {
  return (
    <>
      <p>
        My grandparents were small farmers in India. On a road trip through Iowa
        I saw the other end of it: farms full of machines that a small farmer
        could never buy.
      </p>
      <p>
        I had two goes at that in high school. The first was SHIELD, a robot
        that looks after one plant at a time. The second was Terran, a frame
        that grows food without any soil. One got a patent filing and a paper.
        The other got a price tag.
      </p>
      <Facts
        rows={[
          ["SHIELD, on paper", "45 parts, 3 carts"],
          ["patent", "1 provisional, 12 inventors"],
          ["Terran", "3 tiers, 2 separate loops"],
          ["run on a working farm", "never"],
        ]}
      />

      <Entry when="Aug 2023" title="First, scare off the animals">
        <p>
          I was on a student team with Robolabs and Dublin Robotics, and we were
          picking a problem. This was my first sketch. Sensors under the ground
          feel an animal walking, work out what it is, and a speaker plays a
          sound that only that animal can hear.
        </p>
        <p>
          That&rsquo;s meant to be an animal on the left. The robot came from
          the same few weeks: we stopped guarding the crops and started looking
          after them. We picked cruciferous ones, which is the broccoli,
          cauliflower and cabbage family.
        </p>
        <Versions
          ratio="1400 / 800"
          alt="A SHIELD drawing"
          shots={[
            {
              file: "terran-v-sketch.webp",
              when: "A speaker",
              text: "August 2023. No robot at all yet.",
            },
            {
              file: "terran-v-reel.webp",
              when: "Hose reel",
              text: "The robot, cut open, pulling its water. Drawn from December 2023.",
            },
            {
              file: "terran-v-harvest.webp",
              when: "Harvest",
              text: "Same robot, different cart. Crops ride up a belt into the tank.",
            },
            {
              file: "terran-v-plant.webp",
              when: "Planting",
              text: "Spring 2024. A plow at both ends, a drill in the middle, and the hitch up close.",
            },
            {
              file: "terran-v-paper.webp",
              when: "Published",
              text: "The version in the paper. Every number is a named part.",
            },
          ]}
        >
          These are the team&rsquo;s drawings, apart from the first one.
        </Versions>
      </Entry>

      <Entry when="Autumn 2023" title="One robot, three trailers">
        <p>
          The first robot was a long box with a claw at each end, and lasers and
          sprayers underneath. Every tool lived on the robot, all the time.
        </p>
        <p>
          The next design splits it up. The robot keeps what it uses everywhere:
          battery, motor, cameras, lidar (which measures distance with light),
          soil sensors, a laser for weeds. Everything else goes on a cart.
          It&rsquo;s a tractor that picks its own trailer. The claws went too,
          and shears and a conveyor belt took over.
        </p>
        <Bars
          label="Parts in the published design"
          rows={[
            {
              name: "Robot",
              value: 26,
              more: "Battery, motor, computer, cameras, lidar, tanks, mixer, laser, shears, belt.",
            },
            {
              name: "Soil cart",
              value: 7,
              more: "Plow, drill and its motor, seed container, a seed dispenser with a trapdoor.",
            },
            {
              name: "Hitch",
              value: 5,
              tone: "main",
              more: "Lock, hook, hook motor, sideways motor, and the ring it grabs.",
            },
            {
              name: "Water cart",
              value: 4,
              more: "A frame, a hose, wheels, and a reel that keeps the hose off the soil.",
            },
            {
              name: "Harvest cart",
              value: 3,
              more: "A frame, wheels and a storage tank.",
            },
          ]}
        >
          Counted from the tables in the paper.
        </Bars>
        <p>
          The new problem was the blue bar. If nobody&rsquo;s there, the robot
          has to back up to a cart and hook on by itself. The design uses a
          pintle hitch, the heavy hook you&rsquo;d see on a truck. A motor opens
          it like a claw, a second motor swings it sideways, and magnets pull
          the last bit into line.
        </p>
      </Entry>

      <Entry when="2023 to 2024" title="Every plant gets asked the same things">
        <p>
          A normal tractor treats a field as one thing. SHIELD treats it as a
          lot of separate plants. It drives up to one, asks a set of yes or no
          questions, does what the answers say, then moves on. So a seedling can
          sit next to a cabbage that&rsquo;s ready to cut, and each gets its own
          treatment.
        </p>
        <p>Here&rsquo;s that logic. You set up the plant.</p>
        <BeTheRobot />
        <p>
          Two bits I like. After it adds lime or sulphur it tests the soil
          again, because it doesn&rsquo;t trust itself. And when it finds an
          insect it works out which one before doing anything, since some of
          them are on your side.
        </p>
        <Pic
          file="terran-logic.webp"
          w={1400}
          h={785}
          alt="The paper's full flowchart: about forty small boxes and diamonds joined by a tangle of arrows"
        >
          The same thing as printed in the paper. You can see why I made you a
          slider.
        </Pic>
      </Entry>

      <Entry when="Jun 2024" title="A lab with a green light">
        <p>
          That summer I was at UC Berkeley&rsquo;s MET Innovation Academy, and
          Professor Kenichi Soga gave us a lecture and showed us round the lab,
          the Center for Smart Infrastructure. They put sensors in things that
          usually don&rsquo;t get any, like pipes, and watch how they change.
          One project runs fibre optic cable along the Hayward fault.
        </p>
        <Lab>
          With Professor Soga, and a little battery-powered board from the same
          set of lab photos.
        </Lab>
        <p>
          Professor Soga gave us feedback on Terran as well, which is the next
          bit.
        </p>
      </Entry>

      <Entry when="Sep 2024" title="Then we went smaller">
        <p>
          SHIELD is a big machine, and you need a field for it. In September
          four of us started on something you could stand next to: Ethan Chen,
          Rohan Philip, Agastya Sidher and me. We split the research, and I took
          the biofertiliser and nutrients.
        </p>
        <p>
          Terran is hydroponics, which means growing plants in water instead of
          soil. They sit in trays stacked three high, so one patch of floor gets
          used three times. The trays flood, the roots drink, and the water
          drains back to be used again.
        </p>
        <Loops />
        <p>
          Biofertiliser is plant food made with living microbes. It gets its own
          tank and its own pipes, so you can change the feed without touching
          the water. The plan was to track pH, nutrients, oxygen, conductivity,
          temperature and light, and have a small NVIDIA Jetson computer next to
          the frame decide what to do. The first plan did that in the cloud. The
          later one keeps it on the farm.
        </p>
        <Facts
          rows={[
            ["1. frame", "aluminium"],
            ["2. feed loop", "HDPE pipes and tank"],
            ["3. water loop", "PVC pipes, HDPE tank"],
            ["4. flood trays", "fibre-reinforced plastic"],
            ["5. plant holders", "hemp-fibre bioplastic"],
            ["computer", "NVIDIA Jetson Nano"],
          ]}
        />
        <p>
          Those are the five stages in the model at the top. It comes from our
          pitch video.
        </p>
      </Entry>

      <Entry when="6 Jan 2025" title="The paperwork">
        <p>
          SHIELD&rsquo;s patent application went in at the start of January. I
          want to be exact here, because people hear &ldquo;patent&rdquo; and
          picture a certificate.
        </p>
        <p>
          It&rsquo;s a provisional application. That&rsquo;s a dated note to the
          US patent office saying &ldquo;we had this idea, and here&rsquo;s how
          it works&rdquo;. It holds your place for a year. Nobody there examines
          it, and it never turns into a patent by itself. Ours covers the whole
          combination: the robot, the carts, the hitch and the logic that picks
          between them. There are 12 inventors and I&rsquo;m one of them.
        </p>
        <p>
          The paper came out that October, in the Youth Innovation Journal. It
          has ten authors. It&rsquo;s a design paper, so it tells you what each
          part is and how they&rsquo;d work together. It doesn&rsquo;t have test
          results, because there wasn&rsquo;t a test.{" "}
          <Out to="https://static1.squarespace.com/static/68f03354b22f613e25f92137/t/6902d275baad1a1ef23948ee/1761792629466/YIJ+-+SHIELD.pdf">
            You can read it here
          </Out>
          .
        </p>
      </Entry>

      <Entry when="Feb 2025" title="Our farm for small farmers cost $50,000">
        <p>
          That was the install price in an early pitch. Then $5,000 a month for
          the data. For the people who couldn&rsquo;t afford the other machines.
        </p>
        <Bars
          label="What we'd charge for the hardware, $"
          rows={[
            { name: "Early pitch", value: 50000 },
            { name: "Sensors, later", value: 1500, tone: "main" },
            { name: "Frame, later", value: 500, tone: "main" },
          ]}
        >
          Prices we planned, from our own pitches. Feed and data were extra both
          times.
        </Bars>
        <p>
          By the pitch video the frame was $500 and the sensors were $1,500. You
          could buy one, see if it paid for itself, then add another.
        </p>
      </Entry>

      <Entry when="2025" title="People started listening">
        <p>
          In April we came 2nd in the Zuora climate challenge, part of
          NFTE&rsquo;s World Series of Innovation. We were in the Top 100 of the
          Blue Ocean Competition, finalists at the GENIUS Olympiad and the
          Paradigm Challenge, and we entered the Conrad Challenge. Two
          newspapers wrote about us.
        </p>
        <p>
          If you watch the pitch video, we sound very sure of ourselves. So
          here&rsquo;s the slower version.
        </p>
        <Claims />
      </Entry>

      <Entry when="Jan 2026" title="Where it stopped">
        <p>
          Neither one ever ran on a working farm. SHIELD is a full set of
          drawings, a patent filing and a paper. Terran is a 3D model, a plan
          and a lot of pitches. In January 2026 we stopped.
        </p>
        <p>
          <Out to="https://www.youtube.com/watch?v=HTlI9NxZe-g">
            The pitch video
          </Out>
          ,{" "}
          <Out to="https://www.instagram.com/reels/DQyrudzE-D7/">the reel</Out>,
          and the stories in{" "}
          <Out to="https://www.pleasantonweekly.com/technology/2025/12/22/dublin-teen-leads-agriculture-tech-startup/">
            Pleasanton Weekly
          </Out>{" "}
          and{" "}
          <Out to="https://www.independentnews.com/news/dublin_news/startup-company-led-by-students-develops-hydroponics-system-for-small-scale-farms/article_ef16be81-3b20-4c67-8d80-ae59f3b0e4d3.html">
            The Independent
          </Out>
          .
        </p>
      </Entry>
      <p className="thanks">
        Terran was Ethan Chen, Rohan Philip, Agastya Sidher and me. The SHIELD
        paper is by me, Nilasha Naveen, Nirupa Rao, Krishna Eduri, Anusha
        Sundar, Shlok Powar, Sayansh Gupta, Hari Kathrani, Joshua Amaladass and
        Alex Colin. The patent filing and the drawings belong to that whole
        team, not to Terran.
      </p>
    </>
  );
}
