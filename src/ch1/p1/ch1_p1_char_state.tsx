import { signal } from "@preact/signals";
import * as d3 from "d3";
import { sc_optns, ec_optns, ag_m, ht_m, wt_m } from "./ch1_p1_char_stats";
import img_pathsnew from "../../assets/ch01/p1/pathsnew.svg"
import img_scsamples from "../../assets/ch01/p1/skinsamples.png"

// Other globals
export const W_total = 1100;
export const H = 650;

// =============================================
// ||                                         ||
// ||                                         ||
// ||            CHARACTER TRAITS             ||

export const char_sc = signal(
  sc_optns[Math.floor(Math.random() * sc_optns.length)],
);
export const set_char_sc = (sc: d3.RGBColor) => {
  char_sc.value = sc;
};

export const char_ec = signal(
  ec_optns[Math.floor(Math.random() * ec_optns.length)],
);
export const set_char_ec = (ec: d3.RGBColor) => {
  char_ec.value = ec;
};

export const char_ag = signal(ag_m);
export const set_char_ag = (ag: number) => {
  char_ag.value = ag;
};

export const char_ht = signal(ht_m);
export const set_char_ht = (ht: number) => {
  char_ht.value = ht;
};

export const char_wt = signal(wt_m);
export const set_char_wt = (wt: number) => {
  char_wt.value = wt;
};

// ||                                         ||
// ||                                         ||
// =============================================

// ===============================================================
// ||                   CHARACTER FACE SVG                      ||
// ===============================================================

// IMPORT AND SORT SVG
const char_fc_paths_doc = await d3.svg(
  img_pathsnew
);
console.log(char_fc_paths_doc);
export const paths_svg = d3.select(char_fc_paths_doc.documentElement).remove();

// Remove extraneous bits of svg
await paths_svg;
//   .selectAll("g")
//   .attr("style", null)
//   .attr("stroke", "black")
//   .attr("stroke-weight", null)
//   .attr("fill", "transparent")
//   .selectAll("path")
//   .attr("style", null)
//   .attr("stroke", null)
//   .attr("stroke-weight", null)
//   .attr("fill", null);
// await paths_svg
//   .selectAll(".hair, .face")
//   .attr("fill", char_sc.value.toString());
// await paths_svg
//   .selectAll(".eyes")
//   .attr("fill", char_ec.value.toString())
//   .selectAll(".eyes_white")
//   .attr("fill", "#fffff7");

export type CharacterFeaturePath = {
  id_p?: string;
  transform_p?: string;
  d_p?: string;
};

export type CharacterFeatureGroup = {
  id_g?: string;
  transform_g?: string;
  paths?: CharacterFeaturePath[];
};

// Make array selections of all the feature layers
const arr_feature_names = ["face", "eyes", "brow", "nose", "mout", "hair"];
const arr_features = Array.from(arr_feature_names, (name, i) => {
  const selection = paths_svg.selectAll("." + name).nodes();
  const selectionarr: CharacterFeatureGroup[] = selection.map((node) => {
    let s = d3.select(node);
    // console.log(s.attr("transform"))
    return {
      id_g: s.attr("class"),
      transform_g: s.attr("transform"),
      paths: s
        .selectAll("path")
        .nodes()
        .map((node) => {
          return {
            id_p: d3.select(node).attr("class"),
            transform_p: d3.select(node).attr("transform"),
            d_p: d3.select(node).attr("d"),
          };
        }),
    };
  });
  return [...selectionarr];
});

console.log(arr_features);

// RANDOMIZE CHARACTER FACE
export const char_fc_face = signal(
  arr_features[0][Math.floor(Math.random() * arr_features[0].length)],
);

export const char_fc_eyes = signal(
  arr_features[1][Math.floor(Math.random() * arr_features[1].length)],
);

export const char_fc_brow = signal(
  arr_features[2][Math.floor(Math.random() * arr_features[2].length)],
);

export const char_fc_nose = signal(
  arr_features[3][Math.floor(Math.random() * arr_features[3].length)],
);

export const char_fc_mout = signal(
  arr_features[4][Math.floor(Math.random() * arr_features[4].length)],
);

export const char_fc_hair = signal(
  arr_features[5][Math.floor(Math.random() * arr_features[5].length)],
);

export const shuffle_char_fc = () => {
  char_fc_face.value =
    arr_features[0][Math.floor(Math.random() * arr_features[0].length)];

  char_fc_eyes.value =
    arr_features[1][Math.floor(Math.random() * arr_features[1].length)];

  char_fc_brow.value =
    arr_features[2][Math.floor(Math.random() * arr_features[2].length)];

  char_fc_nose.value =
    arr_features[3][Math.floor(Math.random() * arr_features[3].length)];

  char_fc_mout.value =
    arr_features[4][Math.floor(Math.random() * arr_features[4].length)];

  char_fc_hair.value =
    arr_features[5][Math.floor(Math.random() * arr_features[5].length)];
};

// ===============================================================
// ||                   SAMPLE SKIN COLOR                       ||
// ===============================================================
type Sample = {
  swt: d3.RGBColor;
  obs: d3.RGBColor;
  prd: d3.RGBColor;
};
var skinsamples: Sample[] = [];

function sample_clr_at(
  ctx: CanvasRenderingContext2D,
  i: number,
  j: number,
  sampleAvgSz = 1,
) {
  const avgsz = Math.max(1, Math.ceil(sampleAvgSz));

  let s_R = 0;
  let s_G = 0;
  let s_B = 0;

  if (avgsz > 1) {
    let sample = ctx.getImageData(i, j, avgsz, avgsz); // <- why does this trigger insecure operation
    s_R =
      d3.fsum(sample.data, (d, i) => {
        return i % 4 == 0 ? d : 0;
      }) /
      avgsz ** 2;
    s_G =
      d3.fsum(sample.data, (d, i) => {
        return i % 4 == 1 ? d : 0;
      }) /
      avgsz ** 2;
    s_B =
      d3.fsum(sample.data, (d, i) => {
        return i % 4 == 2 ? d : 0;
      }) /
      avgsz ** 2;
  } else {
    let pixel = ctx.getImageData(i, j, 1.0, 1.0);
    s_R = pixel.data[0];
    s_G = pixel.data[1];
    s_B = pixel.data[2];
  }

  return d3.rgb(s_R, s_G, s_B);
}

async function load_skinsamples(image_url: string) {
  let image = new Image();
  image.onload = async () => {
    console.log("skin samples loaded");

    console.log("creating skinsample canvas");
    let skinsample_canvas = d3
      .create("canvas")
      .attr("id", "skinsamples")
      .attr("height", 4000)
      .attr("width", 4000);
    console.log("canvas created");
    let node = await skinsample_canvas.node();

    if (node != null) {
      console.log("canvas node acquired");
      let ctx = node.getContext("2d");
      if (ctx != null) {
        console.log("canvas context acquired");
        await ctx.drawImage(image, 0, 0);
        console.log("image drawn");

        // Sampling
        const skinsamples_cols = 54;
        const skinsamples_hbase = 15;
        const skinsamples_hspace = 24.94;
        const skinsamples_rows = 19;
        const skinsamples_vbase = 13;
        const skinsamples_vspace = 52.4;
        const skinsamples_disttopredicted = 17;
        const skinsamples_rowsinlastcol = skinsamples_rows - 4;

        console.log("beginning sampling process");
        for (let pt_i = 0; pt_i < skinsamples_cols; pt_i += 1) {
          for (let pt_j = 0; pt_j < skinsamples_rows; pt_j += 1) {
            if (
              pt_i < skinsamples_cols - 1 ||
              pt_j < skinsamples_rowsinlastcol
            ) {
              const i = skinsamples_hbase + pt_i * skinsamples_hspace;
              const j = skinsamples_vbase + pt_j * skinsamples_vspace;

              var obs: d3.RGBColor = await sample_clr_at(ctx, i, j);
              var prd: d3.RGBColor = await sample_clr_at(
                ctx,
                i,
                j + skinsamples_disttopredicted,
              );

              // Find distance sqd of observed to each sample in array
              let dists: [d3.RGBColor, number][] = Array.from(
                sc_optns,
                (sc) => {
                  return [
                    sc,
                    (sc.r - obs.r) ** 2 +
                      (sc.g - obs.g) ** 2 +
                      (sc.b - obs.b) ** 2,
                  ];
                },
              );

              let closest_clr: d3.RGBColor = d3.sort(dists, (d) => d[1])[0][0];

              // Add observed & predicted RGB to array
              skinsamples.push({
                swt: closest_clr,
                obs: obs,
                prd: prd,
              });
            }
          }
        }
        console.log("sampling done (ideally):");
        console.log(skinsamples);

        // Grouping skinsamples
        console.log("returning groups:");
        skinsamples_grps = d3.group(skinsamples, (d) => d.swt);
        console.log(skinsamples_grps);
        return;
      }
    }
  };
  image.crossOrigin = "anonymous";
  image.src = image_url;
  return image;
}

var skinsamples_grps: d3.InternMap<d3.RGBColor, Sample[]>;
await load_skinsamples(img_scsamples);

export async function predict_sc(
  observed_sc: d3.RGBColor,
): Promise<d3.RGBColor> {
  console.log(observed_sc);
  let predict_arr: Sample[] = await skinsamples_grps.get(observed_sc)!; // TODO: figure out why this doesn't fetch the new vlaue
  console.log(predict_arr);
  const predict_grp: Sample =
    predict_arr[Math.floor(Math.random() * predict_arr.length)];
  console.log(predict_grp.prd);
  return predict_grp.prd;
}
