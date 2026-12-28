import {
  Bars,
  Commits,
  Entry,
  Facts,
  Lines,
  Versions,
} from "@/components/notebook";
import { Clip, Out, Pic, Thanks } from "@/components/story-bits";
import { Depth, Funnel } from "./player-two-parts";

// the 19 shoulder press clips, sorted by how far the robot trailed before the second pass
const LAG = [
  [20, 0],
  [20, 0],
  [20, 0],
  [20, 0],
  [20, 0],
  [20, 0],
  [20, 0],
  [20, 0],
  [20, 20],
  [20, 20],
  [20, 20],
  [20, 20],
  [40, 0],
  [40, 0],
  [40, 0],
  [40, 20],
  [40, 20],
  [40, 40],
  [60, 40],
] as const;
const lagLine = (which: 0 | 1) => LAG.map((p, i) => [i + 1, p[which]] as const);

const STEPS = [
  { name: "plan", value: 4.7 },
  { name: "search", value: 192.8 },
  { name: "download and track", value: 775.2 },
  { name: "judge", value: 1.2, tone: "main" as const },
  { name: "retarget", value: 32.4 },
  { name: "write the dataset", value: 0.002 },
];

const TURNED = [
  {
    name: "the clip at the top",
    value: 33.3,
    tone: "main" as const,
  },
  { name: "skull crushers", value: 35.8, tone: "bad" as const },
  {
    name: "alternating press",
    value: 41,
    tone: "bad" as const,
  },
  {
    name: "pronated press",
    value: 44.4,
    tone: "bad" as const,
  },
  { name: "seated press", value: 55.8, tone: "bad" as const },
  {
    name: "internal rotation",
    value: 68.3,
    tone: "bad" as const,
  },
  {
    name: "supine bridge",
    value: 86.9,
    tone: "bad" as const,
  },
  { name: "kneeling band row", value: 88.3, tone: "bad" as const },
];

export default function Story() {
  return (
    <>
      <p>
        Robots learn new moves from recordings of people doing them. Getting
        those recordings is the expensive part: somebody wears a rig, or drives
        the robot by hand, for hours. Meanwhile YouTube is full of people doing
        every physical thing there is.
      </p>
      <p>
        So you type one sentence. An agent finds videos it&rsquo;s allowed to
        use, tracks the body in each one and copies the move onto a simulated
        robot. Then it throws most of them away. What&rsquo;s left becomes
        training data, with the source and the licence on every clip.
      </p>
      <Facts
        rows={[
          ["written in", "TypeScript, Python, MuJoCo"],
          ["watches", "Creative Commons video only"],
          ["robots", "Unitree G1, SO-101, Franka Panda"],
          ["one run", "68 videos in, 22 kept, 17 minutes"],
        ]}
      />
      <Commits slug="player-two" />

      <Entry when="Fri 19:48" title="It started as a person waving at a laptop">
        <p>
          The first version took 19 minutes and had nothing to do with YouTube.
          You stood in front of your webcam, a simulated humanoid copied your
          arms, and if the recording passed eleven checks it got saved. The
          server didn&rsquo;t trust your browser either. It ran your recording
          again in its own simulator to see if it really happened.
        </p>
        <Pic
          file="player-two-wall.webp"
          w={1400}
          h={599}
          alt="A dark wall of recorded episodes from the first webcam version"
        >
          The original idea: a wall of episodes, one per person who waved at
          their laptop.
        </Pic>
        <p>
          It worked. The problem is you still need a person at a laptop, for
          every single recording. Two hours later we pointed the same tracking
          at downloaded video.
        </p>
      </Entry>

      <Entry when="Fri 21:35" title="Put a real robot in the middle">
        <p>
          A stick figure can copy anything. A robot can&rsquo;t. So we loaded a
          real one, the Unitree G1, into a physics simulator called MuJoCo, with
          its real joint limits and motor strength. Now the question is, what
          angles does this robot need for its arm to point where yours does?
        </p>
        <p>
          It works that out by nudging. Move each joint a tiny bit, see which
          way the arm swings, step towards the answer, and do that four times.
          That&rsquo;s called inverse kinematics. The motors needed help too.
          The settings that came with the G1 were so stiff that any quick move
          maxed out its shoulders, so the stiffness went from 500 down to 120.
        </p>
        <p>
          Using a real robot means it&rsquo;s allowed to fail. Drag the clip at
          the top to the middle of the press. Four of its eight arm joints are
          at their limit. The person&rsquo;s hands go overhead, and the
          robot&rsquo;s stop out to the sides.
        </p>
      </Entry>

      <Entry when="Fri 23:18" title="One camera, and the depth is a lie">
        <p>
          A video is flat. The tracking model will still tell you how far away
          each hand is, but it&rsquo;s guessing, and in a shoulder press it
          guesses badly. So we used an old drawing trick. If your forearm looks
          full length, it&rsquo;s flat to the camera. If it looks half as long,
          it&rsquo;s pointing at you or away from you. The model only gets asked
          which of the two.
        </p>
        <Depth />
      </Entry>

      <Entry when="Sat 01:48" title="Then the same trick, on a desk arm">
        <p>
          A humanoid has shoulders in roughly human places, so you can copy the
          angles. An SO-101 is a small arm bolted to a table. What would you
          even copy?
        </p>
        <p>
          The hand. It takes where your wrist is, compared to your shoulder, and
          divides by the length of your arm, so tall and short people come out
          the same. Then it shrinks that to fit 85% of what the robot can reach.
          Across the 21 clips it kept, the arm was off by 0.14 to 0.85 cm.
        </p>
        <div className="pair">
          <Clip
            file="player-two-g1.mp4"
            w={720}
            h={405}
            alt="A person's movement copied onto a simulated humanoid robot"
          >
            Onto the G1.
          </Clip>
          <Clip
            file="player-two-so101.mp4"
            w={720}
            h={405}
            alt="A person's movement copied onto a simulated robot arm"
          >
            Onto the SO-101.
          </Clip>
        </div>
      </Entry>

      <Entry when="Sat 01:57" title="One sentence in, a dataset out">
        <p>
          The part you see first got built last. You type &ldquo;Unitree G1,
          dumbbell shoulder press&rdquo;. Before any AI gets involved, plain
          rules check if that robot could physically do it. Ask the desk arm for
          jumping jacks and it says no, and tells you why.
        </p>
        <Pic
          file="player-two-refuse.webp"
          w={1400}
          h={875}
          alt="The site refusing jumping jacks on a one-armed robot, with two suggested fixes"
        >
          &ldquo;An SO-101 is one arm. Jumping jacks need two arms and
          legs.&rdquo;
        </Pic>
        <p>
          Then Gemini plans the search. It writes a few things to look up, and
          one rule a computer can check, like &ldquo;an arm goes above 65
          degrees, at least once, sideways&rdquo;. If it&rsquo;s down, something
          simpler takes over. That happened on the real run: the big model was
          busy, a smaller one did the planning, and we only found out from the
          log.
        </p>
      </Entry>

      <Entry when="Sat 03:41" title="Seated people made the robot lunge">
        <p>
          If you sit on a bench, your thighs point at the camera. Copy that and
          the robot does a lunge in the middle of a shoulder press. So now it
          checks how far the knees have dropped, and if you&rsquo;re sitting for
          more than 60% of the clip, it leaves the legs alone. That&rsquo;s why
          the robot at the top is standing.
        </p>
        <p>
          Crossed legs were worse. With one camera you can&rsquo;t tell which
          leg is in front, so the robot walked its legs through each other. Now
          each leg has to stay on its own side. Two clips still got it wrong,
          and those are left out by hand. We never fixed them properly.
        </p>
      </Entry>

      <Entry when="Sat 13:42" title="Most of this is a machine for saying no">
        <p>
          The judge isn&rsquo;t an AI. It&rsquo;s ten or eleven checks on the
          body-tracking numbers: at least three seconds long, facing the camera,
          arms in the frame, shoulders turned no more than 35 degrees, no sudden
          jumps. Same clip, same answer, every time. And every no comes with the
          number that caused it.
        </p>
        <p>
          The sneaky one is when a video cuts from a front camera to a back
          camera. The person&rsquo;s still in the same spot, about the same
          size. What gives it away is that their shoulders swap sides in one
          frame.
        </p>
        <Funnel />
        <Bars
          rows={TURNED}
          unit="&deg;"
          label="how far the shoulders were turned away from the camera, by clip"
          max={95}
        >
          The limit is 35 degrees, and nine clips died on it. The clip at the
          top of this page got in with 33.3.
        </Bars>
        <Bars
          rows={STEPS}
          unit=" s"
          label="where the 16 minutes 46 seconds went"
        >
          Judging all 36 videos took 1.2 seconds. Downloading and tracking them
          took 13 minutes. YouTube said no to 24 of the 51 downloads.
        </Bars>
      </Entry>

      <Entry
        when="Sat 15:00"
        title="Commanding the robot before it needs to move"
      >
        <p>
          Motors are always a bit late. If you&rsquo;re controlling a robot
          live, you just live with it. With a video you already know what
          happens next. So it plays the whole clip once, measures how late the
          robot was, then plays it again and gives every order that much
          earlier.
        </p>
        <Lines
          x="clip"
          y="how far the robot trailed, ms"
          from={0}
          series={[
            { name: "first pass", points: lagLine(0), tone: "quiet" },
            { name: "second pass", points: lagLine(1) },
          ]}
        >
          The 19 shoulder press clips. Eight of them come out exactly in time,
          and the worst goes from 60 ms to 40. All 21 of the desk arm clips go
          from 40 ms to zero.
        </Lines>
        <p>
          Then it saves everything in LeRobot&rsquo;s format, which robotics
          people already use, and loads it back to make sure nothing went
          missing. Every clip keeps its link, its author and its licence. The
          rejected ones are listed too, with the check they failed.
        </p>
        <Versions
          ratio="1400 / 875"
          alt="The Player Two site"
          shots={[
            {
              file: "player-two-compose.webp",
              when: "ask",
              text: "Fill in the blanks: a robot, and a thing for it to do.",
            },
            {
              file: "player-two-run.webp",
              when: "watch",
              text: "The six steps as they happen, each writing to the run trace.",
            },
            {
              file: "player-two-results.webp",
              when: "results",
              text: "What survived, person on the left, robot on the right.",
            },
            {
              file: "player-two-viewer.webp",
              when: "check",
              text: "Any clip, with its source, author, licence and measured numbers.",
            },
          ]}
        />
      </Entry>

      <Entry title="What it doesn&rsquo;t do">
        <p>
          Nobody has trained a robot on this yet, so I can&rsquo;t tell you it
          works for that. The gripper never closes either. At this size, a hand
          that&rsquo;s open and a hand around a dumbbell measure about the same,
          so closing it would be a guess.
        </p>
        <p>
          And it&rsquo;s only as good as the judge, which is 268 lines of limits
          picked by looking at bad clips. It&rsquo;s strict on purpose. 68
          videos went in and 22 came out.
        </p>
      </Entry>
      <Thanks>
        Uses MediaPipe Pose, MuJoCo and the LeRobot format, and the Unitree G1
        and SO-101 models from MuJoCo Menagerie. Every clip is Creative Commons
        and credited in the data. The six seconds at the top are tracked from{" "}
        <Out to="https://www.youtube.com/watch?v=2HdeGWc0UF4">a video</Out> by
        Physique Development (CC BY).
      </Thanks>
    </>
  );
}
