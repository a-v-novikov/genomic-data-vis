import * as d3 from "d3";
import { W_total, char_sc } from "../ch1_p1_char_state";
import img_scidea from "../../../assets/ch01/p1/scidea.png";

const arr_phases = [0, 1, 2, 3];
const sc_margin = 70;
const sc_W = W_total * 0.9;
const sc_W_box = (sc_W - 2 * sc_margin) / 5;
const sc_H = sc_W_box + 2 * sc_margin;
const sc_gap = sc_W_box / 3;
const sc_W_split = sc_W_box * 0.77;
const sc_H_split = Math.round((sc_W_box * 0.85) / 3);
const sc_gap_split = (sc_W_box - 3 * sc_H_split) / 2;

export function VisContSkin() {
  const visradius = 10;

  return (
    <div>
      <div id="preamble_sc" class="flex">
        <div class="w-[60%]">
          <p>
            The primary factors in predicting skin color are eleven known
            genomic principal components (PCs). Additional accuracy comes from
            factoring sex, age, and related SNPs into the model.
          </p>
          <p>
            But how can we "measure" skin color, since it varies so much
            throughout the face? Well, if we sample several key areas and then
            take an average of those samples, we can get a pretty good
            representation.
          </p>
          <p>
            We can model skin color as an RGB value this way. This lets us
            measure the accuracy between the observed and predicted colors,
            across each of the three channels. Click the button below to watch
            an example prediction for your avatar's skin color.
          </p>
        </div>
        <div style="padding: 0px ${20}px; margin: auto; width: max-content;">
          <img src={img_scidea} style="height: 320px;"></img>
        </div>
      </div>

      <svg id="sc_gif" width={sc_W} height={sc_H}>
        <rect
          id="sc_simbtn"
          fill={char_sc.value.formatHex()}
          width={sc_W_box}
          height={sc_W_box}
          x={70}
          y={70}
          rx={visradius}
          ry={visradius}
          class="hover:cursor-pointer"
          opacity={1}
          onClick={loopvis_sc}
        ></rect>
      </svg>

      <div id="postamble_sc">
        <p>
          It turns out that skin color can be pretty accurately predicted. Each
          channel shows a strong correlation (~0.7). Skin color is 81%
          heritable.
        </p>
      </div>
    </div>
  );
}

// Infinite looping for eye color vis ==============================================================================

async function loopvis_sc() {
  // Arrays for box positions and opacities in each phase
  const arr_x_phase_0 = Array.from(arr_phases, (i) => {
    return sc_margin + Math.max(0, i - 1) * (sc_W_box + sc_gap);
  });
  const arr_a_phase_0 = [0, 0, 0, 0];
  const arr_x_phase_1 = Array.from(arr_phases, (i) => {
    return sc_margin + i * (sc_W_box + sc_gap);
  });
  const arr_a_phase_1 = [1, 1, 1, 1];
  const arr_x_phase_2 = Array.from(arr_phases, (i) => {
    return sc_margin + (Math.floor(i / 2) + 1) * (sc_W_box + sc_gap);
  });
  const arr_a_phase_2 = [1, 0, 0, 1];

  const variation = 20;
  const rgbcols = ["#DA4C4C", "#90BC43", "#3597BC"];

  let triggerbtn = await d3.select("#sc_simbtn");

  const visradius = 10;
  let p = 0;
  while (p < 1) {
    // Transition out
    triggerbtn.transition().delay(800).attr("opacity", 0).end();
    p = p + 1;

    // Create predicted color
    const new_sc = d3
      .rgb(
        char_sc.value.r + Math.trunc((Math.random() - 0.5) * variation),
        char_sc.value.g + Math.trunc((Math.random() - 0.5) * variation),
        char_sc.value.b + Math.trunc((Math.random() - 0.5) * variation),
      )
      .clamp();

    let sc_gif_clrs = await [new_sc, new_sc, char_sc.value, char_sc.value];
    const rgbcols = ["#DA4C4C", "#90BC43", "#3597BC"];
    // // Animations
    const delay = 2100;
    const duration = 700;

    // CREATE / UPDATE THE COLORS
    const svg_gif = await d3.select("#sc_gif");
    const phase = svg_gif
      .selectAll(".sc_phase")
      .data(sc_gif_clrs)
      .join(
        (enter) =>
          enter.append("g").each(function (clr, n) {
            const g = d3.select(this);
            const i = 3 - n;

            g.classed("sc_phase", true)
              .attr("transform", `translate(${arr_x_phase_0[i]} ${sc_margin})`)
              .attr("opacity", arr_a_phase_0[i])
              .append("rect")
              .classed("sc_phase_bg", true)
              .attr("height", sc_W_box)
              .attr("width", sc_W_box)
              .attr("x", 0)
              .attr("y", 0)
              .attr("rx", visradius)
              .attr("ry", visradius)
              .attr("fill", i == 0 || i == 3 ? clr.formatHex() : "white");

            if (i == 1 || i == 2) {
              g.selectAll(".sc_phase_RGBsplit")
                .data([clr.r, clr.g, clr.b])
                .join("g")
                .each(function (d, j) {
                  const fwidth = Math.trunc(sc_W_split * (d / 255));
                  let split = d3.select(this);
                  split
                    .attr(
                      "transform",
                      `translate(0 ${j * (sc_H_split + sc_gap_split)})`,
                    )
                    .attr("fill", rgbcols[j]);
                  split
                    .append("rect")
                    .attr("fill", "whitesmoke")
                    .attr("width", sc_W_split)
                    .attr("height", sc_H_split)
                    .attr("x", i == 1 ? 0 : sc_W_box - sc_W_split)
                    .attr("y", 0)
                    .attr("y", 0)
                    .attr("rx", visradius)
                    .attr("ry", visradius);
                  split
                    .append("rect")
                    .attr("width", fwidth)
                    .attr("height", sc_H_split)
                    .attr("x", i == 1 ? 0 : sc_W_box - fwidth)
                    .attr("y", 0)
                    .attr("y", 0)
                    .attr("rx", visradius)
                    .attr("ry", visradius);
                  split
                    .append("text")
                    .classed("sc_phase_RGBtext", true)
                    .attr("dominant-baseline", "middle")
                    .attr("text-anchor", i == 1 ? "end" : "start")
                    .attr("x", i == 1 ? sc_W_box : 0)
                    .attr("y", sc_H_split / 2)
                    .attr("fill", "black")
                    .html(`${d}`);
                });
            } else {
              let boxtext = i == 0 ? "Actual" : "Predicted";
              g.append("text")
                .html(`${boxtext}`)
                .attr("x", sc_W_box / 2)
                .attr("y", sc_W_box + 5)
                .attr("text-anchor", "middle")
                .attr("dominant-baseline", "hanging");
            }
          }),
        (update) =>
          update.each(function (clr, n) {
            const i = 3 - n;
            const g = d3.select(this);
            const rgb_clrs = [clr.r, clr.g, clr.b];
            g.select(".sc_phase_bg").attr(
              "fill",
              i == 0 || i == 3 ? clr.formatHex() : "white",
            );

            if (i == 1 || i == 2) {
              g.selectAll(".sc_phase_RGBtext")
                .data(rgb_clrs)
                .join(
                  (enter) => enter,
                  (update) => update.html((d, j) => `${d}`),
                  (exit) => exit.remove(),
                );
            }
          }),
        (exit) => exit.remove(),
      );

    // TRANSITIONS
    await phase
      .transition()
      .delay((d, i) => 100 + delay * (3 - i))
      .duration(duration)
      .attr(
        "transform",
        (d, i) => `translate(${arr_x_phase_1[3 - i]} ${sc_margin})`,
      )
      .attr("opacity", (d, i) => arr_a_phase_1[3 - i])
      .end();

    await phase
      .transition()
      .delay(delay * 2)
      .duration(duration)
      .attr(
        "transform",
        (d, i) => `translate(${arr_x_phase_2[3 - i]} ${sc_margin})`,
      )
      .attr("opacity", (d, i) => arr_a_phase_2[3 - i])
      .end();

    await phase
      .transition()
      .delay(delay * 2)
      .duration(duration)
      .attr(
        "transform",
        (d, i) => `translate(${arr_x_phase_0[3 - i]} ${sc_margin})`,
      )
      .attr("opacity", (d, i) => arr_a_phase_0[3 - i])
      .end();

    // Transition back in
    triggerbtn.transition().style("opacity", 1).end();
    triggerbtn.raise();
  }
}

// const sc_ideaurl = await FileAttachment("scidea.png").url()

// const sc_margin = 70;
// const sc_W = W_total * 0.9
// const sc_W_box = (sc_W - 2 * sc_margin) / 5
// const sc_H = sc_W_box + 2 * sc_margin
// const sc_gap = sc_W_box/3
// const sc_W_split = sc_W_box * 0.77
// const sc_H_split = Math.round((sc_W_box * 0.85) / 3)
// const sc_gap_split = (sc_W_box - 3 * sc_H_split) / 2

// const arr_phases = [0, 1, 2, 3]

// // Arrays for box positions and opacities in each phase
// const arr_x_phase_0 = Array.from(arr_phases, (i) => {
//   return sc_margin + Math.max(0, i - 1) * (sc_W_box + sc_gap)})
// const arr_a_phase_0 = [1, 0, 0, 0]
// const arr_x_phase_1 = Array.from(arr_phases, (i) => {
//   return sc_margin + i * (sc_W_box + sc_gap)})
// const arr_a_phase_1 = [1, 1, 1, 1]
// const arr_x_phase_2 = Array.from(arr_phases, (i) => {
//   return sc_margin + (Math.floor(i/2) + 1) * (sc_W_box + sc_gap)})
// const arr_a_phase_2 = [1, 0, 0, 1]

// function setup_vis_skincolor() {
//   const container = d3.select("#viscont_skincolor").html(``)

//   container.append("div")
//     .attr("id", "preamble_sc")
//     .style("display", "flex")
//     .html(`
//       <div style="width: 50%;">
//         <p>
//           [Placeholder: What is used to predict skin color]
//         </p>
//         <p>
//           Similarly to eye color, to account for variations accross the face
//           skin color can be "measured" by taking an average of samples from different areas.
//         </p>
//         <p>
//           In order to make predictions, we also model skin color using the RGB system.
//           Below, observe some possible predictions for your avatar's skin color.
//         </p>
//       </div>
//       <div style="padding: 0px ${20}px; margin: auto; width: max-content;">
//         <img src=${sc_ideaurl} style="height: 300px;">
//         </img>
//       </div>
//     `)

//   // Create looping gif components
//   const sc_svg = container.append("svg")
//     .attr("id", "sc_gif")
//     .attr("width", sc_W)
//     .attr("height", sc_H)

//   container.append("div")
//       .attr("id", "postamble_sc")
//       .html(`
//         <p style="max-width: 100%;">
//           Accross each channel, skin color prediction also shows a very strong correlation.
//         </p>
//       `)
// }

// Infinite looping for skin color vis ==============================================================================

// // Colors
// const sc_variation = 20
// const rgbcols = ["#DA4C4C", "#90BC43", "#3597BC"]

// // Animations
// const sc_delay = 2100
// const sc_duration = 700

// const visradius = 10

// async function loopvis_sc() {
//   let p = 0
//   while (p < 500) {
//     p = p + 1

//     // Create predicted color
//     const new_sc = d3.rgb(
//       char_sc.r + Math.trunc((Math.random() - 0.5) * sc_variation),
//       char_sc.g + Math.trunc((Math.random() - 0.5) * sc_variation),
//       char_sc.b + Math.trunc((Math.random() - 0.5) * sc_variation),
//     ).clamp()

//     let sc_gif_clrs = await [new_sc, new_sc, char_sc, char_sc]

//     // CREATE / UPDATE THE COLORS
//     const svg_gif = await d3.select("#sc_gif")
//     const phase = svg_gif
//       .selectAll(".sc_phase")
//       .data(sc_gif_clrs)
//       .join(
//         enter => enter.append("g")
//           .each(function(clr, n) {
//             const g = d3.select(this)
//             const i = 3 - n

//             g.classed("sc_phase", true)
//               .attr('transform', `translate(${arr_x_phase_0[i]} ${sc_margin})`)
//               .attr("opacity", arr_a_phase_0[i])
//               .append("rect")
//                 .classed("sc_phase_bg", true)
//                 .attr("height", sc_W_box)
//                 .attr("width", sc_W_box)
//                 .attr("x", 0)
//                 .attr("y", 0)
//                 .attr("rx", visradius)
//                 .attr("ry", visradius)
//                 .attr("fill", (i == 0 || i == 3) ? clr : "white")

//             if (i == 1 || i == 2) {
//               g.selectAll(".sc_phase_RGBsplit")
//                 .data([clr.r, clr.g, clr.b])
//                 .join("g")
//                 .each(function (d, j) {
//                   const fwidth = Math.trunc(sc_W_split * (d / 255))
//                    let split = d3.select(this)
//                    split
//                       .attr("transform", `translate(0 ${j * (sc_H_split + sc_gap_split)})`)
//                       .attr("fill", rgbcols[j])
//                     split
//                       .append("rect")
//                         .attr("fill", "whitesmoke")
//                         .attr("width", sc_W_split)
//                         .attr("height", sc_H_split)
//                         .attr("x", (i == 1) ? 0 : sc_W_box  - sc_W_split)
//                         .attr("y", 0)
//                         .attr("rx", visradius)
//                         .attr("ry", visradius)

//                     split
//                       .append("rect")
//                         .attr("width", fwidth)
//                         .attr("height", sc_H_split)
//                         .attr("x", (i == 1) ? 0 : sc_W_box  - fwidth)
//                         .attr("y", 0)
//                         .attr("rx", visradius)
//                         .attr("ry", visradius)
//                     split
//                       .append("text")
//                           .classed("sc_phase_RGBtext", true)
//                           .attr("dominant-baseline", "middle")
//                           .attr("text-anchor", (i == 1) ? "end" : "start")
//                           .attr("x", (i == 1) ? sc_W_box : 0)
//                           .attr("y", sc_H_split / 2)
//                           .attr("fill", "black")
//                           .html(`${d}`)
//                })
//             } else {
//               let boxtext = (i == 0)? "Actual" : "Predicted"
//               g.append("text")
//                 .html(`${boxtext}`)
//                 .attr("x", sc_W_box / 2)
//                 .attr("y", sc_W_box + 5)
//                 .attr("text-anchor", "middle")
//                 .attr("dominant-baseline", "hanging")
//             }
//           })
//         ,update => update
//           .each(function (clr, n) {
//             const i = 3 - n
//             const g = d3.select(this)
//             const rgb_clrs = [clr.r, clr.g, clr.b]
//             g.select(".sc_phase_bg").attr("fill", (i == 0 || i == 3) ? clr : "white")

//             if (i == 1 || i == 2) {
//               g.selectAll(".sc_phase_RGBtext")
//                 .data(rgb_clrs)
//                 .join(
//                   enter => enter
//                   ,update => update
//                     .html((d, j) => `${d}`)
//                   ,exit => exit.remove()
//               )
//             }
//           })
//         ,exit => exit.remove()
//     )

//     // TRANSITIONS
//     await phase.transition()
//       .delay((d, i) => sc_delay + sc_delay * (3 - i))
//       .duration(sc_duration)
//       .attr('transform', (d, i) => `translate(${arr_x_phase_1[(3 - i)]} ${sc_margin})`)
//       .attr("opacity", (d, i) => arr_a_phase_1[(3 - i)])
//       .end()

//     await phase.transition()
//       .delay(sc_delay * 2)
//       .duration(sc_duration)
//       .attr('transform', (d, i) => `translate(${arr_x_phase_2[(3 - i)]} ${sc_margin})`)
//       .attr("opacity", (d, i) => arr_a_phase_2[(3 - i)])
//       .end()

//     await phase.transition()
//       .delay(sc_delay * 2)
//       .duration(sc_duration)
//       .attr('transform', (d, i) => `translate(${arr_x_phase_0[(3 - i)]} ${sc_margin})`)
//       .attr("opacity", (d, i) => arr_a_phase_0[(3 - i)])
//       .end()
//   }
// }
