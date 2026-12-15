import * as d3 from "d3";
import { ChapterFrame } from "../common/frame_chapter.tsx";
import { W_total } from "../chapter_01/phase_01/char_state.tsx";
import { signal } from "@preact/signals";
import { useState } from "preact/hooks";
import type { ReactNode } from "preact/compat";
import { PhaseFrame } from "../common/frame_phase.tsx";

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
      keyevent: true
    },
    {
      year: 2003,
      text: "The Harvard Personal Genome Project is launched in the US.",
      keyevent: true
    },
    {
      year: 2012,
      text: "The Harvard Personal Genome Project is launched in the US.",
      keyevent: true
    },
    {
      year: 2019,
      text: "The Harvard Personal Genome Project is launched in the US.",
      keyevent: true
    },
    {
      year: 2020,
      text: "The Harvard Personal Genome Project is launched in the US.",
      keyevent: true
    },
    {
      year: 2023,
      text: "The Harvard Personal Genome Project is launched in the US.",
      keyevent: true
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
      keyevent: true
    },
  ];
  const cards_anc: card[] = [
    {
      year: 1983,
      text: "Ancestry Publishing is founded.",
      keyevent: true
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
      keyevent: true
    },
  ];
  const cards_23m: card[] = [
    {
      year: 2006,
      text: "23&Me is founded.",
      keyevent: true
    },
    {
      year: 2007,
      text: "23&Me begins offering direct-to-consumer testing.",
      keyevent: true
    },
    {
      year: 2010,
      text: "23andMe reports using its database to validate NIH-published work identifying mutations in the glucocerebrosidase gene as a risk factor for Parkinson's disease.",
      keyevent: true
    },
    {
      year: 2015,
      text: "23&Me begins pursuing in-house drug discovery under former Genentech executive Richard Scheller, with Parkinson's disease as a primary focus.",
    },
    {
      year: 2016,
      text: "23&Me uses self-reported customer data to identify 17 genetic loci associated with depression.",
      keyevent: true
    },
    {
      year: 2026,
      text: "23&Me publishes data in Science showing that a single rare variant in EGFR dramatically increases risk for lung cancer.",
      keyevent: true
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
          let [visibility, setVisibility] = useState(card.keyevent == undefined? false : card.keyevent);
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
