// GROUPS for metrics from Sweeney et al.

import * as d3 from "d3";
import { GLOBALHEIGHT, distSq, type Posn } from "../../util";
import img_iconmeta from "../../assets/ch02/meta.svg"
import img_iconvotr from "../../assets/ch02/votr.svg"
import img_iconpubl from "../../assets/ch02/publ.svg"

 // GLOBAL VARS
  export const W = GLOBALHEIGHT * 0.9;
  export const H = GLOBALHEIGHT * 0.8;
  export const ctr_W = W / 2;
  export const ctr_H = H / 2;
  export const vis_r = GLOBALHEIGHT * 0.35;
  export const grp_distFromCtrFactor = vis_r;
  export const grp_rFactor = 1.2;
  export const n = 579; // Number of participants

// GROUPS
export type GroupProps = {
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

export class Group {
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

  export const grpMeta: Group = new Group({
    stateIdx: 2,
    name: "Metadata",
    iconSrc: img_iconmeta,
    nTotal: 109,
    nUnique: 80,
    nInOverlapWithNext: 12,
    assignedPrime: 5,
    displayFill: "var(--theme-text)",
    displayCtr: {
      x: ctr_W + Math.cos((Math.PI / 3) * 5) * grp_distFromCtrFactor * 1.1,
      y: ctr_H + Math.sin((Math.PI / 3) * 5) * grp_distFromCtrFactor * 1.1,
    },
    displayRadius: vis_r * grp_rFactor,
  });

  export const grpVotr: Group = new Group({
    stateIdx: 0,
    name: "Voter registries",
    iconSrc: img_iconvotr,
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

  export const grpPubl: Group = new Group({
    stateIdx: 1,
    name: "Public records",
    iconSrc: img_iconpubl,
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

  export const groups = [grpMeta, grpVotr, grpPubl];