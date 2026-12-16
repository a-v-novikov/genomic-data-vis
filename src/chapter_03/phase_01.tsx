import { useState } from "preact/hooks";
import { ChapterFrame } from "../components/frame_chapter";
import { PhaseFrame } from "../components/frame_phase";
import * as d3 from "d3";
import {
  clamp,
  hashString,
  mulberry32,
  randomNormalFrom,
  shuffle,
  smoothstep,
} from "../util";

function croodlesAvatar(id: string | number | boolean) {
  return `https://api.dicebear.com/9.x/croodles/svg?seed=${encodeURIComponent(id)}&size=96`;
}

export function Chapter03Phase01() {
  // AVATAR SELECTION =====================
  const [seeds, setSeeds] = useState(
    Array.from({ length: 5 }, () => Math.random().toString(36).slice(2, 8)),
  );

  function randomSeed() {
    return Math.random().toString(36).slice(2, 8);
  }
  function refreshSeeds() {
    setSeeds(Array.from({ length: 5 }, () => randomSeed()));
  }

  // SVG ==================================

  // SNP Range slider
  const snp_min = 0;
  const snp_max = 50000;

  let snp_startValue = 0;
  let snp_endValue = 18000;
  let snp_endPct = (snp_endValue / snp_max) * 100;

  const [sliderPct, setSliderPct] = useState(snp_endPct);

  // SVG Setup: DNA for slider
  const snp_H = 100;
  const snp_margin = 20;
  const snp_helix_amp = (snp_H - 2 * snp_margin) / 2;
  const snp_helix_W = 125;
  const snp_midY = snp_margin + snp_helix_amp;
  const snp_runggap = 30;

  let snp_path = `M 0 ${snp_margin}`;
  for (let i = 0; i < Math.ceil(1100 / snp_helix_W) + 1; i++) {
    let delta_Y = (i % 2 == 1 ? -1 : 1) * snp_helix_amp;
    snp_path = snp_path.concat(` 
          q ${snp_helix_W / 4} ${0} ${snp_helix_W / 2} ${delta_Y}
          q ${snp_helix_W / 4} ${delta_Y} ${snp_helix_W / 2} ${delta_Y}`);
  }

  const clipId = `dna-range-clip-${Math.random().toString(36).slice(2)}`;

  // SVG Setup: main vis
  const width = 1100;
  const height = 620;

  const x = d3
    .scaleLinear()
    .domain([-1.65, 1.65])
    .range([90, width - 90]);

  const y = d3
    .scaleLinear()
    .domain([-1.25, 1.25])
    .range([height - 120, 240]);

  // Participants
  const snpCount = snp_min - snp_max;
  const snpPercent = snpCount / 50000;
  const refreshSeed = `refresh-${randomSeed()}`;
  const globalRng = mulberry32(hashString(refreshSeed));
  const groupIsMarker: boolean = globalRng() < 0.5;

  const group_A = groupIsMarker
    ? "group with the genetic marker patterns"
    : "reference population";
  const group_B = !groupIsMarker
    ? "group with the genetic marker patterns"
    : "reference population";

  // Participant setup
  function mixedCrowd() {
    const counts = {
      reference: 0,
      general: 0,
      marker: 1,
    };

    const avatarPool = Array.from(
      { length: counts.general + counts.marker + counts.reference },
      (_, i) => croodlesAvatar(`pool-${refreshSeed}-${i}`),
    );

    const groupList = [
      ...Array.from({ length: counts.reference }, () => "reference"),
      ...Array.from({ length: counts.general }, () => "general"),
      ...Array.from({ length: counts.marker }, () => "marker"),
    ];

    const shuffledGroups = shuffle(groupList, globalRng);

    const cols = 10;
    const xGap = 48;
    const yGap = 52;

    const seen = [0, 0, 0];

    return shuffledGroups.map((group, i) => {
      const seed = randomSeed();
      const id = `${group}-${i}-${seed}`;
      const rng = mulberry32(hashString(id));

      const col = i % cols;
      const row = Math.floor(i / cols);

      const baseX = (col - (cols - 1) / 2) * xGap;
      const baseY = row * yGap - 10;

      const jitterX = randomNormalFrom(rng, 0, 11);
      const jitterY = randomNormalFrom(rng, 0, 11);
      const rotation = randomNormalFrom(rng, 0, 3);

      const startX = baseX / 250 + jitterX / 250;
      const startY = 0.06 + baseY / 250 + jitterY / 250;

      let clusterCenterX = 0;
      let clusterCenterY = 0;
      let spreadX = 0.3;
      let spreadY = 0.2;
      // let targetColor = grey;

      const revealRank = rng();

      const faintReveal = smoothstep(0.18, 0.28, sliderPct / 100);
      const mainReveal = smoothstep(0.28, 0.6, sliderPct / 100);
      const strongReveal = smoothstep(0.6, 1.0, sliderPct / 100);

      const moveStart = smoothstep(0.46, 0.64, sliderPct / 100);
      const moveMid = smoothstep(0.64, 0.84, sliderPct / 100);
      const moveStrong = smoothstep(0.84, 1.0, sliderPct / 100);

      let groupMove = clamp(
        0.12 * moveStart + 0.45 * moveMid + 0.9 * moveStrong,
      );

      const [targetX, targetY, revealStrength, targetColor] = (() => {
        switch (group) {
          case "general": {
            const angle = rng() * Math.PI * 2;

            const baseRadiusX = 0.45 + rng() * 0.35;
            const baseRadiusY = 0.3 + rng() * 0.25;

            const noiseX = randomNormalFrom(rng, 0, 0.06);
            const noiseY = randomNormalFrom(rng, 0, 0.1);

            const t = clamp(
              0.03 * faintReveal +
                0.05 * mainReveal +
                0.07 * strongReveal -
                revealRank * 1.22,
            );

            groupMove *= 1.0;

            return [
              clusterCenterX + Math.cos(angle) * baseRadiusX + noiseX,
              clusterCenterY + Math.sin(angle) * baseRadiusY + noiseY,
              Math.pow(t, 2.0) * 0.05,
              "lightgray",
            ];
          }
          case "reference": {
            const t = clamp(
              0.15 * faintReveal +
                0.72 * mainReveal +
                1.0 * strongReveal -
                revealRank * 0.64,
            );

            groupMove *= 1.0;
            return [
              clusterCenterX + randomNormalFrom(rng, 0, 0.18),
              clusterCenterY + randomNormalFrom(rng, 0, 0.15),
              Math.pow(t, 1.22),
              "var(--theme-blue)",
            ];
          }

          default: {
            const t = clamp(
              0.18 * faintReveal + 0.78 * mainReveal + 1.0 * strongReveal - 0, //p.revRank * 0.58,
            );

            groupMove *= 0.95;

            return [
              clusterCenterX + randomNormalFrom(rng, 0, spreadX * 0.5),
              clusterCenterY + randomNormalFrom(rng, 0, spreadY * 0.5),

              Math.pow(t, 1.18),
              "var(--theme-red)",
            ];
          }
        }
      })();

      groupMove = clamp(groupMove);

      return {
        id,
        group,
        avatar: avatarPool[i % avatarPool.length],
        x: startX + (targetX - startX) * groupMove,
        y: startY + (targetY - startY) * groupMove,
        startX: startX,
        startY: startY,
        targetX: targetX,
        targetY: targetY,
        rotation,
        revealStrength,
        color: d3.interpolateRgb("lightgray", targetColor),
      };
    });
  }

  const people = mixedCrowd();
  const avatarSize = 40;

  var startX = Math.random();
  var targetX = Math.random();
  const startY = Math.random();
  const targetY = Math.random();
  const chaban = people.map((p, i) => {
    console.log("startX" + startX)
    return (
      <g>
        <circle
          cx={x(startX + ((targetX - startX) * sliderPct) / 100)}
          cy={y(startY + ((targetY - startY) * sliderPct) / 100)}
          r={p.group === "general" ? avatarSize * 0.37 : avatarSize * 0.4}
          fill={p.color(p.revealStrength)}
          onClick={(ev) => {
            console.log(ev.currentTarget.getAttribute("cx"));
          }}
        ></circle>

        {/* <image>

                </image> */}
      </g>
    );
  });

  return (
    <PhaseFrame>
      <div id="wrap-chooseavatar" class="flex gap-[40px] items-center">
        <p class="font-sans">Choose your avatar</p>
        {seeds.map((seed) => {
          return (
            <label class="flex">
              <input type="radio" name="avatarChoice" value={seed}></input>
              <span>
                <img
                  src={`https://api.dicebear.com/9.x/croodles/png?seed=${seed}&size=72`}
                  width="46"
                  height="46"
                  style="filter: grayscale(100%); border-radius: 999px;"
                ></img>
              </span>
            </label>
          );
        })}
      </div>

      <div id="wrap-refresh">
        <button onClick={refreshSeeds}>Refresh avatars</button>
      </div>

      <div id="wrap-text" class="h-[100px]">
        <p>
          As more genetic data is revealed, hidden membership in a dataset
          becomes easier to detect.
        </p>
        {sliderPct < 20 && (
          <p>
            Too little genetic data is revealed to tell whether you match the
            reference population or the group with genetic marker.
          </p>
        )}
        {sliderPct >= 20 && sliderPct < 40 && (
          <p>
            Early patterns are emerging, but it is still unclear whether you
            align more with the reference population or the group with genetic
            marker.
          </p>
        )}
        {sliderPct >= 40 && sliderPct < 50 && (
          <p>
            There are early signs that your genetic data may match the {group_A}
            .
          </p>
        )}
        {sliderPct >= 50 && sliderPct <= 80 && (
          <p>
            It is becoming likely that your genetic data matches the {group_A}{" "}
            rather than the {group_B}.
          </p>
        )}
        {sliderPct > 80 && (
          <p>Your genetic data now strongly matches the {group_A}.</p>
        )}
      </div>

      <div id="wrap-svg">
        <svg height={height} width={width} viewBox={`0 0 ${width} ${height}`}>
          {chaban}
        </svg>
      </div>

      <div id="wrap-slider" class="font-sans">
        <div class="w-full flex justify-between">
          <p>Use the slider to choose how much genetic data is revealed</p>
          <p>{sliderPct}% of genetic data revealed</p>
        </div>
        <div
          class={`w-[calc(100% - 2 * var(--space-xl))] h-[${snp_H}px] m-(--space-xl) relative rounded-(--theme-border-r) flex items-center`}
        >
          <svg class="w-full bg-zinc-100 rounded-(--theme-border-r) h-[90%]">
            <path
              stroke-width={3.5}
              stroke={"var(--color-zinc-500)"}
              fill="transparent"
              d={snp_path}
            ></path>
            <path
              stroke-width={3.5}
              stroke={"var(--color-zinc-500)"}
              fill="transparent"
              transform={`translate(${-snp_helix_W} 0)`}
              d={snp_path}
            ></path>
            {Array.from({ length: Math.ceil(1100 / snp_runggap) + 1 }).map(
              (v, i) => {
                let rung_X = 0 + i * snp_runggap;
                let rung_H =
                  Math.abs(
                    Math.sin(
                      ((rung_X + snp_helix_W / 2) / snp_helix_W) * Math.PI,
                    ),
                  ) * snp_helix_amp;
                return (
                  <path
                    stroke-width={2}
                    stroke={"var(--color-zinc-500)"}
                    fill="transparent"
                    d={`M ${rung_X} ${snp_midY - rung_H} l 0 ${rung_H * 2}`}
                  ></path>
                );
              },
            )}
          </svg>
          <input
            type="range"
            class="slider-dna w-full h-full absolute top-[0px] left-[0px]"
            min={0}
            max={100}
            defaultValue={100 - (snp_endValue / snp_max) * 100}
            onInput={(ev) => {
              setSliderPct(100 - ev.currentTarget.valueAsNumber);
            }}
          ></input>
        </div>
      </div>
    </PhaseFrame>
  );
}
