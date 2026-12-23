import type { Signal } from "@preact/signals";
import {
  char_ec,
  char_fc_brow,
  char_fc_eyes,
  char_fc_face,
  char_fc_hair,
  char_fc_mout,
  char_fc_nose,
  char_sc,
  paths_svg,
  type CharacterFeatureGroup,
} from "./ch1_p1_char_state";
import type { RGBColor } from "d3";

export type CharFeatureGroupHTMLProps = {
  group?: Signal<CharacterFeatureGroup>;
  group_fill?: Signal<RGBColor>;
  stroke_width?: number;
};

export function CharFeatureGroupHTML({
  group = char_fc_face,
  group_fill,
  stroke_width = 6,
}: CharFeatureGroupHTMLProps = {}) {
  return (
    <g
      transform={group.value.transform_g}
      id={group.value.id_g}
      stroke="black"
      stroke-width={stroke_width}
      fill={group_fill == null ? "transparent" : group_fill.value.formatHex()}
    >
      {group.value.paths?.map((p) => {
        return (
          <path
            transform={p.transform_p}
            d={p.d_p}
            fill={p.id_p == "eyes_white" ? "white" : undefined}
          ></path>
        );
      })}
    </g>
  );
}

export type CharSVGProps = {
  width?: number;
};

export function CharSVG({ width = 200 }: CharSVGProps = {}) {
  //   Define new SVG properties
  const og_W = 664.62634;
  const og_H = 922.07336;
  const ratio = og_H / og_W;
  console.log(char_fc_face.value);
  const new_W = width;
  const new_H = ratio * new_W;
  const stroke_width = 6;

  return (
    <svg width={new_W} height={new_H} viewBox={`0 0 ${og_W} ${og_H}`}>
      <CharFeatureGroupHTML
        group={char_fc_face}
        group_fill={char_sc}
      ></CharFeatureGroupHTML>
      <CharFeatureGroupHTML
        group={char_fc_eyes}
        group_fill={char_ec}
      ></CharFeatureGroupHTML>
      <CharFeatureGroupHTML group={char_fc_brow}></CharFeatureGroupHTML>
      <CharFeatureGroupHTML group={char_fc_nose}></CharFeatureGroupHTML>
      <CharFeatureGroupHTML group={char_fc_mout}></CharFeatureGroupHTML>
      <CharFeatureGroupHTML
        group={char_fc_hair}
        group_fill={char_sc}
      ></CharFeatureGroupHTML>
    </svg>
  );
}
