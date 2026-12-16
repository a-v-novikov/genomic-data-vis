import * as d3 from "d3";
import { ChapterFrame } from "../components/frame_chapter.tsx";
import { W_total } from "../chapter_01/phase_01/char_state.tsx";
import { signal } from "@preact/signals";
import { useState } from "preact/hooks";
import type { ReactNode } from "preact/compat";
import { PhaseFrame } from "../components/frame_phase.tsx";

export function Chapter04() {
  const yr_start = 1980;
  const yr_end = 2026;

  const timeline_margin = 20;
  const timeline_H = 4500;
  const timeline_pct = d3
    .scaleLinear()
    .domain([0, 100])
    .range([timeline_margin, timeline_H]);

  const timeline_yr = d3
    .scaleLinear()
    .domain([yr_start, yr_end])
    .range([timeline_margin, timeline_H]);

  type card = {
    year: number;
    text: string;
    keyevent?: boolean;
  };

  const clr_uns = "#F42B2B";
  const clr_pgp = "#183351";
  const clr_anc = "#F6A813";
  const clr_23m = "#780B85";

  const cards_uns: card[] = [
    {
      year: 1988,
      text: "The Harvard Personal Genome Project is launched in the US.",
      keyevent: true,
    },
    {
      year: 2003,
      text: "The Harvard Personal Genome Project is launched in the US.",
      keyevent: true,
    },
    {
      year: 2012,
      text: "The Harvard Personal Genome Project is launched in the US.",
      keyevent: true,
    },
    {
      year: 2019,
      text: "The Harvard Personal Genome Project is launched in the US.",
      keyevent: true,
    },
    {
      year: 2020,
      text: "The Harvard Personal Genome Project is launched in the US.",
      keyevent: true,
    },
    {
      year: 2023,
      text: "The Harvard Personal Genome Project is launched in the US.",
      keyevent: true,
    },
  ];
  const cards_pgp: card[] = [
    {
      year: 2005,
      text: "The Harvard Personal Genome Project is launched in the US.",
    },
    {
      year: 2013,
      text: "Lorem Ipsum.",
    },
    {
      year: 2018,
      text: "Several DNA mutations that would have been expected by expert consensus to affect health of the participants had not done so, indicating that getting health data from the human genome was difficult.",
      keyevent: true,
    },
  ];
  const cards_anc: card[] = [
    {
      year: 1983,
      text: "Ancestry Publishing is founded.",
      keyevent: true,
    },
    {
      year: 1998,
      text: "MyFamily.com is launched.",
    },
    {
      year: 2009,
      text: "Ancestry.com becomes a publicly traded company.",
    },
    {
      year: 2021,
      text: "Ancestry.com helps in the solving of the George Seitz murder case.",
      keyevent: true,
    },
  ];
  const cards_23m: card[] = [
    {
      year: 2006,
      text: "23&Me is founded.",
      keyevent: true,
    },
    {
      year: 2007,
      text: "23&Me begins offering direct-to-consumer testing.",
      keyevent: true,
    },
    {
      year: 2010,
      text: "23andMe reports using its database to validate NIH-published work identifying mutations in the glucocerebrosidase gene as a risk factor for Parkinson's disease.",
      keyevent: true,
    },
    {
      year: 2015,
      text: "23&Me begins pursuing in-house drug discovery under former Genentech executive Richard Scheller, with Parkinson's disease as a primary focus.",
    },
    {
      year: 2016,
      text: "23&Me uses self-reported customer data to identify 17 genetic loci associated with depression.",
      keyevent: true,
    },
    {
      year: 2026,
      text: "23&Me publishes data in Science showing that a single rare variant in EGFR dramatically increases risk for lung cancer.",
      keyevent: true,
    },
  ];

  type TimeLineAxisProps = {
    id?: string;
    clr?: string;
    xpos?: number;
    ypos?: number;
  };

  let timeline_axis_W = 6;

  function TimeLineAxis({
    id = "default",
    clr = "black",
    xpos = 0,
    ypos = 0,
  }: TimeLineAxisProps = {}) {
    return (
      <svg
        id={"timelineaxis_" + id}
        height={timeline_H + 2 * timeline_margin}
        width={timeline_axis_W}
        transform={`translate(${xpos} 0)`}
      >
        <g stroke-width={3}>
          <circle fill={clr} cx={timeline_axis_W / 2} cy={ypos} r="3"></circle>
          <path
            stroke={clr}
            d={`M ${timeline_axis_W / 2} ${ypos} L ${timeline_axis_W / 2} ${timeline_pct(100)} z`}
          ></path>
          <circle
            fill={clr}
            cx={timeline_axis_W / 2}
            cy={timeline_pct(100)}
            r="3"
          ></circle>
        </g>
      </svg>
    );
  }

  type TimeLineProps = {
    create_axis?: boolean;
    id?: string;
    card_arr?: card[];
    clr?: string;
    xpos?: number;
  };

  function TimeLine({
    create_axis = false,
    id = "default",
    card_arr = [],
    clr = "black",
    xpos = 0,
  }: TimeLineProps = {}) {
    let card_W = 200;
    let card_H = 100;
    let start_yr = d3.min(card_arr.map((c) => c.year))!;
    let sig = signal(true);
    return (
      <div
        id={"timeline_" + id}
        class="absolute top-[0px]"
        style={`width: ${card_W}px; height: ${timeline_H + 2 * timeline_margin}px; left: ${xpos - card_W / 2 + timeline_axis_W / 2}px;`}
      >
        {create_axis && (
          <TimeLineAxis
            id={id}
            clr={clr}
            xpos={card_W / 2 - timeline_axis_W / 2}
            ypos={timeline_yr(start_yr)}
          ></TimeLineAxis>
        )}

        {card_arr.map((card) => {
          let [visibility, setVisibility] = useState(
            card.keyevent == undefined ? false : card.keyevent,
          );
          return (
            <div
              id={"bubblecard_" + id + "_" + card.year.toString()}
              style={`
                      width: ${card_W}px; 
                      max-height: ${card_H}px; 
                      left: ${0}px; 
                      top: ${timeline_yr(card.year)}px; 
                    `}
              class="rounded-[8px] absolute"
            >
              <div
                id={"bubblepulse_" + id + "_" + card.year.toString()}
                class="h-[26px] w-[26px] rounded-[50%] absolute top-[-13px] hover:cursor-pointer timeline-btn-anim"
                style={` 
                      background: radial-gradient(circle, 
                          ${clr} var(--timeline-btn-glow-size), 
                          transparent calc(25% + var(--timeline-btn-glow-size)));
                      left: ${card_W / 2 - 13}px;`}
              ></div>
              {visibility && (
                <div
                  id={"card_" + id + "_" + card.year.toString()}
                  style={`
                      width: ${card_W}px; 
                       
                      border: ${clr} 3px solid;`}
                  class="rounded-[8px] bg-[#FFFFFF] p-[5px] relative"
                >
                  {card.text}
                </div>
              )}
              <div
                id={"bubble_" + id + "_" + card.year.toString()}
                class="h-[18px] w-[18px] rounded-[50%] absolute top-[-9px] hover:cursor-pointer hover:*:bg-(--theme-gray-10)"
                style={` 
                      background-color: ${clr}; 
                      left: ${card_W / 2 - 9}px;`}
                onClick={(ev) => {
                  setVisibility(!visibility);
                  console.log("YAYAAAYYAY");
                }}
              >
                <div class="h-[10px] w-[10px] rounded-[50%] relative bg-[white] left-[4px] top-[4px]"></div>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  const postItSize = 200;

  const cardText = [
    {
      title: "Finding family",
      text: "Placeholder about finding new family members",
    },
    {
      title: "Ancestry insights",
      text: "Placeholder about finding information on heritage",
    },
    {
      title: "Personalized treatment",
      text: "Placeholder about using genetic information to inform more specific treatment plans for certain illnesses",
    },
  ];

  const [[x1, y1], setXY1] = useState([postItSize * 0.05, postItSize * 0.05]);
  const [[x2, y2], setXY2] = useState([postItSize * 0.05, postItSize * 0.05]);
  const [[x3, y3], setXY3] = useState([postItSize * 0.05, postItSize * 0.05]);

  const xState = [x1, x2, x3];
  const yState = [y1, y2, y3];
  const setXYState = [setXY1, setXY2, setXY3];

  const globalPtsTfrm = [
    { x: -110, y: -79 },
    { x: 80, y: -40 },
    { x: 170, y: -65 },
    { x: 400, y: 60 },
    { x: 420, y: -30 },
  ];

  return (
    <ChapterFrame
      number={4}
      title="What discoveries can genomic data help make?"
      subtitle="The wider impact"
    >
      <PhaseFrame>
        <div
          id="scroller_phase1"
          class="overflow-y-scroll w-full h-full flex flex-col gap-(--space-lg)"
        >
          <div class="w-full h-[1200px]">
            <svg class="w-full h-[1200px]">
              <defs>
                <linearGradient
                  id="indexcard"
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="14.5%"
                  spreadMethod="repeat"
                >
                  <stop offset="0%" stop-color="var(--color-zinc-100)" />
                  <stop offset="95%" stop-color="var(--color-zinc-100)" />
                  <stop offset="95%" stop-color="var(--theme-blue)" />
                  <stop offset="100%" stop-color="var(--theme-blue)" />
                </linearGradient>
              </defs>

              <g id="cards">
                {cardText.map((c, i) => {
                  let rotateJitter = Math.trunc(Math.random() * 10 - 5);
                  let distFromPostit = 450;
                  let circleOX = 1100 / 2;
                  let circleOY = 600;
                  let degreeRad = ((40 + i * 50) / 180) * Math.PI;
                  let distX = circleOX + Math.cos(degreeRad) * distFromPostit;
                  let distY = circleOY - Math.sin(degreeRad) * distFromPostit;

                  return (
                    <g
                      id={`card-${c.title}`}
                      transform={`translate(${distX} ${distY})`}
                    >
                      <g
                        id={`rotatedcard-${c.title}`}
                        transform={`rotate(${rotateJitter}) translate(${-postItSize * 0.75} ${-postItSize * 0.5})`}
                      >
                        <rect
                          fill="gray"
                          opacity="0.5"
                          height={postItSize}
                          width={postItSize * 1.5}
                          x={4}
                          y={4}
                          filter="blur(4px)"
                        ></rect>

                        <rect
                          fill="url(#indexcard)"
                          height={postItSize}
                          width={postItSize * 1.5}
                        ></rect>

                        <foreignObject
                          height={postItSize}
                          width={postItSize * 1.5}
                          xmlns="http://www.w3.org/1999/xhtml"
                        >
                          <div class="w-full h-full p-[7px] font-serif bg-zinc-100/75">
                            <h3 class="mt-[19px]">{c.title}</h3>
                            <p>{c.text}</p>
                          </div>
                        </foreignObject>

                        <g
                          id={`cover-${c.title}`}
                          transform={`rotate(${Math.trunc((Math.random() - 0.5) * 6)}) translate(${xState[i]} ${yState[i]})`}
                          onMouseOver={(ev) => {
                            console.log("LLLLLL");
                            setXYState[i]([distX * 400, distY * 400]);
                          }}
                        >
                          <rect
                            fill="gray"
                            opacity="0.5"
                            x={4}
                            y={4}
                            filter="blur(4px)"
                            width={postItSize * 1.4}
                            height={postItSize * 0.9}
                          ></rect>
                          <rect
                            fill="var(--color-yellow-100)"
                            width={postItSize * 1.4}
                            height={postItSize * 0.9}
                          ></rect>
                          <text
                            x={postItSize * 0.7}
                            y={postItSize * 0.45}
                            font-size={"3em"}
                          >
                            ?
                          </text>
                        </g>
                      </g>

                      <path
                        opacity={0.7}
                        stroke="var(--theme-red"
                        fill="transparent"
                        stroke-width={3}
                        d={`M 0 ${-postItSize * 0.5} L ${-distX + 1100 / 2 - 5} ${-distY + ((1000 - postItSize) / 2 - 50)}`}
                      ></path>

                      <circle
                        fill="var(--theme-blue)"
                        r={10}
                        cx={0}
                        cy={-postItSize * 0.5}
                      ></circle>
                    </g>
                  );
                })}
              </g>

              <g id={`card-main`} transform={`translate(${400} ${720})`}>
                <g
                  id={`rotatedcard-main`}
                  transform={`rotate(2) translate(${-postItSize * 0.75} ${-postItSize * 0.5})`}
                >
                  <rect
                    fill="gray"
                    opacity="0.5"
                    height={postItSize * 2.5}
                    width={postItSize * 3}
                    x={4}
                    y={4}
                    filter="blur(4px)"
                  ></rect>

                  <rect height={postItSize * 2.5} width={postItSize * 3}></rect>

                  <foreignObject
                    height={postItSize * 2.5}
                    width={postItSize * 3}
                    xmlns="http://www.w3.org/1999/xhtml"
                  >
                    <div class="w-full h-full p-[20px] font-serif bg-zinc-100">
                      <h3 class="mt-[19px]">Global research</h3>
                      <p>
                        Placeholder about more global abilities for genomic data
                      </p>
                    </div>
                  </foreignObject>
                </g>

                {globalPtsTfrm.map((pt, i) => {
                  return (
                    <g>
                      <path
                        opacity={0.7}
                        stroke="var(--theme-red"
                        fill="transparent"
                        stroke-width={3}
                        d={`M ${pt.x} ${pt.y} L ${-400 + 1100 / 2 - 5} ${-720 + ((1000 - postItSize) / 2 - 50)}`}
                      ></path>

                      <circle
                        fill="var(--theme-blue)"
                        r={10}
                        cx={pt.x}
                        cy={pt.y}
                      ></circle>
                    </g>
                  );
                })}
              </g>

              <g
                id="postit"
                transform={`translate(${(1100 - postItSize) / 2} ${(1000 - postItSize) / 2 - 65})`}
              >
                <rect
                  fill="gray"
                  opacity="0.5"
                  height={postItSize}
                  width={postItSize}
                  x={4}
                  y={4}
                  filter="blur(4px)"
                ></rect>

                <rect
                  fill="var(--color-yellow-100)"
                  height={postItSize}
                  width={postItSize}
                  x={0}
                  y={0}
                  rx={10}
                  ry={10}
                ></rect>
                <rect
                  fill="color-mix(in oklab, var(--color-yellow-200) 25%, var(--color-yellow-100) 75%)"
                  height={postItSize / 7}
                  width={postItSize}
                  x={0}
                  y={0}
                  rx={10}
                  ry={10}
                ></rect>

                <image
                  href="src/assets/ch04/thinking.svg"
                  height={postItSize * 0.8}
                  width={postItSize * 0.8}
                  x={postItSize * 0.1}
                  y={postItSize * 0.1}
                ></image>

                <circle
                  fill="var(--theme-blue)"
                  r={10}
                  cx={postItSize / 2 - 5}
                  cy={12}
                ></circle>
              </g>
            </svg>
          </div>
        </div>
      </PhaseFrame>
      <PhaseFrame>
        <div
          id="scroller_phase2"
          class="overflow-y-scroll w-full h-full flex flex-col gap-(--space-lg)"
        >
          <div id="timelines_wrapper" class="relative w-full shrink-[0] h-max">
            <TimeLine
              id="unsorted"
              card_arr={cards_uns}
              clr={clr_uns}
              xpos={100}
            ></TimeLine>

            <TimeLineAxis
              id="main"
              clr={"var(--theme-text"}
              xpos={W_total * 0.2}
              ypos={timeline_pct(0)}
            ></TimeLineAxis>

            <TimeLine
              create_axis={true}
              id="23m"
              card_arr={cards_23m}
              clr={clr_23m}
              xpos={W_total * 0.4}
            ></TimeLine>

            <TimeLine
              create_axis={true}
              id="anc"
              card_arr={cards_anc}
              clr={clr_anc}
              xpos={W_total * 0.6}
            ></TimeLine>

            <TimeLine
              create_axis={true}
              id="pgp"
              card_arr={cards_pgp}
              clr={clr_pgp}
              xpos={W_total * 0.8}
            ></TimeLine>
          </div>
        </div>
      </PhaseFrame>
    </ChapterFrame>
  );
}
