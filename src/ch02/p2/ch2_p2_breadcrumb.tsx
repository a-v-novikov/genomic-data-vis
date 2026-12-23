import { Cite } from "../../components/hovertext_cite";
import { VisCard } from "../../components/contents_viscard";
import { distSq, GLOBALHEIGHT, type Posn } from "../../util";
import * as d3 from "d3";
import { Component } from "preact";
import {
  useMemo,
  useState,
  type Dispatch,
  type StateUpdater,
} from "preact/hooks";

export function Chapter02Phase02() {
  // GLOBAL VARS
  const W = GLOBALHEIGHT * 0.9;
  const H = GLOBALHEIGHT * 0.8;
  const ctr_W = W / 2;
  const ctr_H = H / 2;
  const vis_r = GLOBALHEIGHT * 0.35;
  const grp_distFromCtrFactor = vis_r;
  const grp_rFactor = 1.2;

  const n = 579; // Number of participants

  // GROUPS
  type GroupProps = {
    stateIdx?: number;
    name?: string;
    iconSrc?: string;
    nTotal?: number;
    nUnique?: number;
    nInOverlapWithNext?: number;
    assignedPrime?: number;
    displayFill?: string;
    displayCtr?: Posn;
    displayRadius?: number;
  };

  class Group {
    stateIdx: number;
    name: string;
    iconSrc: string;
    nTotal: number;
    nUnique: number;
    nInOverlapWithNext: number;
    assignedPrime: number;
    displayFill: string;
    displayCtr: Posn;
    displayRadius: number;
    private displaySVGLayer: d3.Selection<
      SVGGElement,
      unknown,
      HTMLElement,
      any
    >;

    constructor({
      stateIdx = 0,
      name = "",
      iconSrc = "",
      nTotal = 0,
      nUnique = 0,
      nInOverlapWithNext = 0,
      assignedPrime = 1,
      displayFill = "black",
      displayCtr = { x: 0, y: 0 },
      displayRadius = 0,
    }: GroupProps = {}) {
      this.stateIdx = stateIdx;
      this.name = name;
      this.iconSrc = iconSrc;
      this.nTotal = nTotal;
      this.nUnique = nUnique;
      this.nInOverlapWithNext = nInOverlapWithNext;
      this.assignedPrime = assignedPrime;
      this.displayFill = displayFill;
      this.displayCtr = displayCtr;
      this.displayRadius = displayRadius;
      this.displaySVGLayer = d3.select("#______________________________");
    }

    isMember(membershipCoefficent: number): boolean {
      return membershipCoefficent % this.assignedPrime == 0;
    }

    private isPosnInGroup(position: Posn): boolean {
      return distSq(position, this.displayCtr) <= this.displayRadius ** 2;
    }

    private isPosnOutsideGroup(position: Posn): boolean {
      return distSq(position, this.displayCtr) > this.displayRadius ** 2;
    }

    satisfiesGroupConstraints(
      membershipCoefficient: number,
      memberPosition: Posn,
    ): boolean {
      let ins = this.isPosnInGroup(memberPosition);
      let out = this.isPosnOutsideGroup(memberPosition);
      let f = this.isMember(membershipCoefficient) ? ins : out;
      return f;
    }

    initGroupLayerOnSVG(
      layerMain: d3.Selection<SVGGElement, unknown, HTMLElement, any>,
    ) {
      this.displaySVGLayer = layerMain
        .append("g")
        .attr("fill", this.displayFill)
        .attr("opacity", 0.2);
    }

    getLayer() {
      return this.displaySVGLayer;
    }
  }

  const grpMeta: Group = new Group({
    stateIdx: 2,
    name: "Metadata",
    iconSrc: "/src/assets/ch02/meta.svg",
    nTotal: 109,
    nUnique: 80,
    nInOverlapWithNext: 12,
    assignedPrime: 5,
    displayFill: "var(--theme-gray-60)",
    displayCtr: {
      x: ctr_W + Math.cos((Math.PI / 3) * 5) * grp_distFromCtrFactor * 1.1,
      y: ctr_H + Math.sin((Math.PI / 3) * 5) * grp_distFromCtrFactor * 1.1,
    },
    displayRadius: vis_r * grp_rFactor,
  });

  const grpVotr: Group = new Group({
    stateIdx: 0,
    name: "Voter registries",
    iconSrc: "/src/assets/ch02/votr.svg",
    nTotal: 131,
    nUnique: 45,
    nInOverlapWithNext: 74,
    assignedPrime: 2,
    displayFill: "var(--theme-red)",
    displayCtr: {
      x: ctr_W + Math.cos(Math.PI / 3) * grp_distFromCtrFactor,
      y: ctr_H + Math.sin(Math.PI / 3) * grp_distFromCtrFactor,
    },
    displayRadius: vis_r * grp_rFactor,
  });

  const grpPubl: Group = new Group({
    stateIdx: 1,
    name: "Public records",
    iconSrc: "/src/assets/ch02/publ.svg",
    nTotal: 156,
    nUnique: 65,
    nInOverlapWithNext: 17,
    assignedPrime: 3,
    displayFill: "var(--theme-blue)",
    displayCtr: {
      x: ctr_W + Math.cos(Math.PI) * grp_distFromCtrFactor,
      y: ctr_H + Math.sin(Math.PI) * grp_distFromCtrFactor,
    },
    displayRadius: vis_r * grp_rFactor,
  });

  let groups = [grpMeta, grpVotr, grpPubl];




  // CREATING PARTICIPANTS

  // Participant group membership array
  // If participant i is in a Group g, participantGrps[i] % g.assignedPrime == 0 is true else false
  const participantGrps = Array.from({ length: n }, () => {
    return 1;
  });

  let start_interval = 0;
  let end_interval = 0;

  for (let grpIdx in groups) {
    const curGrp = groups[grpIdx];
    const nxtGrp = groups[(parseInt(grpIdx) + 1) % groups.length];

    const curGrpSizeNonOverlap = curGrp.nUnique;
    const curGrpSizeOverlap = curGrp.nInOverlapWithNext;
    const curGrpPrime = curGrp.assignedPrime;
    const nxtGrpPrime = nxtGrp.assignedPrime;

    end_interval = start_interval + curGrpSizeNonOverlap + curGrpSizeOverlap;

    // Fill in the interval with the current group
    for (let i = start_interval; i < end_interval; i++) {
      participantGrps[i] *= curGrpPrime;
    }

    // Fill in the beginning of the overlap with the next group's prime
    for (let i = start_interval + curGrpSizeNonOverlap; i < end_interval; i++) {
      participantGrps[i] *= nxtGrpPrime;
    }

    start_interval = end_interval;
  }

  // Setting positions for all participants
  const participantPosns = useMemo<
    { id: string; dist_X: number; dist_Y: number; clr_r: number }[]
  >(() => {
    console.log("⚠️ High complexity position function runs");
    return Array.from(participantGrps, (p, i) => {
      let grpConstraints = [0, 0, 0];
      let posn: Posn = { x: 0, y: 0 };
      let SAFETY_POSNLOOP = 0; // Safety net

      do {
        // Pick a random angle away from the centre
        const theta = Math.random() * 2 * Math.PI;
        const sin_theta = Math.sin(theta);
        const cos_theta = Math.cos(theta);

        // Move in that direction away from ctr by random pct of the radius
        // Math.sqrt() ensures even, non-centre-biased distribution
        const ctr_dist = Math.sqrt(Math.random()) * vis_r;
        const dist_X = cos_theta * ctr_dist;
        const dist_Y = sin_theta * ctr_dist;

        posn.x = ctr_W + dist_X;
        posn.y = ctr_H + dist_Y;

        // Determine if constraints are satisfied for group members
        if (p > 1) {
          for (let grpIdx in groups) {
            let grp = groups[grpIdx];
            // console.log(p, posn, grp.displayCtr)
            grpConstraints[grpIdx] = grp.satisfiesGroupConstraints(p, posn)
              ? 1
              : 0;
          }
        }

        ++SAFETY_POSNLOOP; // Safety net
        if (SAFETY_POSNLOOP > 50) {
          console.log(
            "Exceeded maximum loops attempting to place participant ",
            i,
            " with membership coefficient ",
            p,
          );
          break;
        }
      } while (grpConstraints.includes(0) && p > 1);

      // Jitter
      const jitterDist = 20;
      let SAFETY_JITTERLOOP = 0;
      do {
        posn.x += (Math.random() * 2 - 1) * jitterDist;
        posn.y += (Math.random() * 2 - 1) * jitterDist;
        ++SAFETY_JITTERLOOP;
        if (SAFETY_JITTERLOOP > 10) {
          console.log(
            "Exceeded maximum loops attempting to safely jitter participant ",
            i,
            " with membership coefficient ",
            p,
          );
          break;
        }
      } while (posn.x < 0 || posn.x > W || posn.y < 0 || posn.y > H);

      const id = `grp_${i}`;

      return {
        id: id,
        dist_X: posn.x,
        dist_Y: posn.y,
        clr_r: 7 + 2 * Math.random(),
      };
    });
  }, []);

  class Ch02Phase01SVG extends Component {
    constructor() {
      super();
    }
    // Lifecycle: Called whenever our component is created
    componentDidMount() {
      console.log("👉 MOUNT: chapter 3 breadcrumbs SVG");
      const debugDisplay = false;
      const small_r = 3;
      const svg = d3.select("#ch2_p1_svg");

      // Layer for the large circles showing group areas and overlap
      const layer_groupDebugDisplay = svg
        .append("g")
        .attr("id", "layer_groupDebugDisplay");
      // Layer for the participant dots that don't have a group visible
      const layer_participantsGroupless = svg
        .append("g")
        .attr("id", "layer_participantsGroupless")
        .attr("filter", "blur(1.5)")
        .attr("fill", "white")
        .attr("stroke", "var(--theme-text)")
        .attr("stroke-width", 1);
      // Layer for the colorful circles under the dots to show group membership
      const layer_groupColors = svg.append("g").attr("id", "layer_groupColors");
      // Layer for the participant dots
      const layer_participants = svg
        .append("g")
        .attr("id", "layer_participants")
        .attr("fill", "white")
        .attr("stroke", "var(--theme-text)")
        .attr("stroke-width", 1);

      groups.forEach((grp, i) => {
        // Group circles for debug
        if (debugDisplay) {
          layer_groupDebugDisplay
            .append("circle")
            .attr("fill", grp.displayFill)
            .attr("cx", grp.displayCtr.x)
            .attr("cy", grp.displayCtr.y)
            .attr("r", grp.displayRadius)
            .attr("opacity", 0.2);
        }

        // Layers for the color groups
        grp.initGroupLayerOnSVG(layer_groupColors);
      });

      participantPosns.map((d, i) => {
        // let unblur = [false, false, false];
        let p = participantGrps[i];
        let grpMember = false;

        for (let grpIdx in groups) {
          let g = groups[grpIdx];
          if (g.isMember(p)) {
            // unblur[grpIdx] = emphasis == g.stateIdx;
            grpMember = true;

            g.getLayer()
              .append("circle")
              .attr("cx", d.dist_X)
              .attr("cy", d.dist_Y)
              .attr("r", d.clr_r * 1.5);
          }
        }

        let layer = grpMember
          ? layer_participants
          : layer_participantsGroupless;
        layer
          .append("circle")
          .attr("id", `personpt_${d.id}`)
          .attr("cx", d.dist_X)
          .attr("cy", d.dist_Y)
          .attr("r", small_r);
      });
    }

    // Lifecycle: Called just before our component will be destroyed
    componentWillUnmount() {
      console.log("👈 UNMOUNT: chapter 3 breadcrumbs SVG");
    }

    render() {
      return <svg id="ch2_p1_svg" width={W} height={H}></svg>;
    }
  }

  return (
    <VisCard canToggle={false} title={`Of the ${n} participants...`}>
      <div class="w-full h-full flex flex-col justify-center items-center">
        <div class="w-full flex gap-(--space-lg)">
          <Ch02Phase01SVG></Ch02Phase01SVG>

          <div class="min-w-[10px]  grow-1 flex flex-col gap-(--space-md) items-center">
            {groups.map((group, i) => {
              const grp = group
              const grp_next = groups[(i + 1) % 3]
              const grp_last = groups[(i + 2) % 3]

              const id = grp.name.slice(0, 4);
              const duration = 300;
              return (
                <div
                  class="grow-1 flex flex-col w-full p-[5px] gap-[5px] bg-zinc-100 hover:bg-(--theme-gray-05) rounded-(--theme-border-r)"
                  onMouseEnter={async (ev) => {
                    let layer = groups[i].getLayer();
                    layer.transition().duration(duration).attr("opacity", 0.4);

                    let cardtext = await d3.select(ev.currentTarget);
                    cardtext
                      .select(`#number_${id}`)
                      .transition()
                      .duration(duration)
                      .style("transform", "scale(0.4)");

                    cardtext
                      .select(`#detail_${id}`)
                      .transition()
                      .duration(duration)
                      .style("bottom", "0px")
                      .style("opacity", "1");
                  }}
                  onMouseLeave={async (ev) => {
                    let layer = groups[i].getLayer();
                    layer.transition().duration(duration).attr("opacity", 0.2);

                    let cardtext = await d3.select(ev.currentTarget);
                    cardtext
                      .select(`#number_${id}`)
                      .transition()
                      .duration(duration)
                      .style("transform", "scale(1)");

                    cardtext
                      .select(`#detail_${id}`)
                      .transition()
                      .duration(duration)
                      .style("bottom", "-10px")
                      .style("opacity", "0");
                  }}
                >
                  <div class="h-[45px] flex gap-[8px]">
                    <span class="p-[4px] h-full aspect-square">
                      <img class="h-full shrink-0" src={grp.iconSrc}></img>
                    </span>
                    <span class="w-full flex items-center text-xl gap">
                      {grp.name} identified
                    </span>
                  </div>

                  <div class="w-full min-h-[10px] grow-1 shrink-0 relative">
                    <div
                      id={`number_${id}`}
                      class="w-full h-[50px] text-center text-8xl origin-top"
                      style={`color: color-mix(in oklch, ${grp.displayFill} 70%, var(--theme-text) 30%)`}
                    >
                      <strong>{grp.nTotal}</strong>
                    </div>
                    <div
                      id={`detail_${id}`}
                      class="absolute opacity-0 bottom-[0%] p-[4px]"
                    >
                      <ul class="list-disc text-lg">
                        <li>
                          {grp.nUnique} were uniquely found this way
                        </li>
                        <li>
                          {grp.nInOverlapWithNext} were also in{" "}
                          <span
                            style={`background-color: color-mix(in oklch, var(--theme-gray-05), ${groups[(i + 2) % 3].displayFill} 15%, var(--theme-text) 5%);`}
                          >
                            {grp_next.name.toLowerCase()}
                          </span>
                        </li>
                        <li>
                          {grp_last.nInOverlapWithNext} were also in{" "}
                          <span
                            style={`background-color: color-mix(in oklch, var(--theme-gray-05), ${groups[(i + 1) % 3].displayFill} 15%, var(--theme-text) 5%);`}
                          >
                            {grp_last.name.toLowerCase()}
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <Cite>Sweeney et al.</Cite>
      </div>
    </VisCard>
  );
}
