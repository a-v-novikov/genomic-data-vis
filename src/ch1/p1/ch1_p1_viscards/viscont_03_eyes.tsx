import * as d3 from "d3";
import { W_total, char_ec } from "../ch1_p1_char_state";
import { Stat } from "../../../components/hovertext_stat";
import img_ecidea from "../../../assets/ch01/p1/ecidea.png";


const arr_phases = [0, 1, 2, 3];
const ec_margin = 70;
const ec_W = W_total * 0.9;
const ec_W_box = (ec_W - 2 * ec_margin) / 5;
const ec_H = ec_W_box + 2 * ec_margin;
const ec_gap = ec_W_box / 3;
const ec_W_split = ec_W_box * 0.77;
const ec_H_split = Math.round((ec_W_box * 0.85) / 3);
const ec_gap_split = (ec_W_box - 3 * ec_H_split) / 2;

export function VisContEyes() {
  const visradius = 10;

  return (
    <div>
      <div id="preamble_ec" class="flex">
        <div class="w-[55%]">
          <p>
            Similarly to skin color, eye color can be "measured" by taking an
            average of samples from all around the iris, the coloured part of
            the eye excluding the pupil.
          </p>
          <p>
            Most of the accuracy in predicting eye color also comes from known
            genomic PCs, with other factors giving marginal improvements in
            predictive power. Below, observe some possible predictions for your
            avatar's eye color.
          </p>
        </div>
        <div style="padding: 0px ${20}px; margin: auto; width: max-content;">
          <img src={img_ecidea} style="height: 300px;"></img>
        </div>
      </div>

      <svg id="ec_gif" width={ec_W} height={ec_H}>
        <rect
          id="ec_simbtn"
          fill={char_ec.value.formatHex()}
          width={ec_W_box}
          height={ec_W_box}
          x={70}
          y={70}
          rx={visradius}
          ry={visradius}
          class="hover:cursor-pointer"
          opacity={1}
          onClick={loopvis_ec}
        ></rect>
      </svg>

      <div id="postamble_ec">
        <p>
          Accross each channel, eye color prediction shows{" "}
          <Stat hoverText="~0.8"> a very strong correlation</Stat>. This is to
          be expected -- it is one of the most genetically determined traits,
          with a heritability of 98%.
        </p>
      </div>
    </div>
  );
}

// Infinite looping for eye color vis ==============================================================================

async function loopvis_ec() {
  // Arrays for box positions and opacities in each phase
  const arr_x_phase_0 = Array.from(arr_phases, (i) => {
    return ec_margin + Math.max(0, i - 1) * (ec_W_box + ec_gap);
  });
  const arr_a_phase_0 = [0, 0, 0, 0];
  const arr_x_phase_1 = Array.from(arr_phases, (i) => {
    return ec_margin + i * (ec_W_box + ec_gap);
  });
  const arr_a_phase_1 = [1, 1, 1, 1];
  const arr_x_phase_2 = Array.from(arr_phases, (i) => {
    return ec_margin + (Math.floor(i / 2) + 1) * (ec_W_box + ec_gap);
  });
  const arr_a_phase_2 = [1, 0, 0, 1];

  const variation = 20;
  const rgbcols = ["#DA4C4C", "#90BC43", "#3597BC"];

  let triggerbtn = await d3.select("#ec_simbtn");

  const visradius = 10;
  let p = 0;
  while (p < 1) {
    // Transition out
    triggerbtn.transition().delay(800).attr("opacity", 0).end();
    p = p + 1;

    // Create predicted color
    const new_ec = d3
      .rgb(
        char_ec.value.r + Math.trunc((Math.random() - 0.5) * variation),
        char_ec.value.g + Math.trunc((Math.random() - 0.5) * variation),
        char_ec.value.b + Math.trunc((Math.random() - 0.5) * variation),
      )
      .clamp();

    let ec_gif_clrs = await [new_ec, new_ec, char_ec.value, char_ec.value];
    const rgbcols = ["#DA4C4C", "#90BC43", "#3597BC"];
    // // Animations
    const delay = 2100;
    const duration = 700;

    // CREATE / UPDATE THE COLORS
    const svg_gif = await d3.select("#ec_gif");
    const phase = svg_gif
      .selectAll(".ec_phase")
      .data(ec_gif_clrs)
      .join(
        (enter) =>
          enter.append("g").each(function (clr, n) {
            const g = d3.select(this);
            const i = 3 - n;

            g.classed("ec_phase", true)
              .attr("transform", `translate(${arr_x_phase_0[i]} ${ec_margin})`)
              .attr("opacity", arr_a_phase_0[i])
              .append("rect")
              .classed("ec_phase_bg", true)
              .attr("height", ec_W_box)
              .attr("width", ec_W_box)
              .attr("x", 0)
              .attr("y", 0)
              .attr("rx", visradius)
              .attr("ry", visradius)
              .attr("fill", i == 0 || i == 3 ? clr.formatHex() : "white");

            if (i == 1 || i == 2) {
              g.selectAll(".ec_phase_RGBsplit")
                .data([clr.r, clr.g, clr.b])
                .join("g")
                .each(function (d, j) {
                  const fwidth = Math.trunc(ec_W_split * (d / 255));
                  let split = d3.select(this);
                  split
                    .attr(
                      "transform",
                      `translate(0 ${j * (ec_H_split + ec_gap_split)})`,
                    )
                    .attr("fill", rgbcols[j]);
                  split
                    .append("rect")
                    .attr("fill", "whitesmoke")
                    .attr("width", ec_W_split)
                    .attr("height", ec_H_split)
                    .attr("x", i == 1 ? 0 : ec_W_box - ec_W_split)
                    .attr("y", 0)
                    .attr("y", 0)
                    .attr("rx", visradius)
                    .attr("ry", visradius);
                  split
                    .append("rect")
                    .attr("width", fwidth)
                    .attr("height", ec_H_split)
                    .attr("x", i == 1 ? 0 : ec_W_box - fwidth)
                    .attr("y", 0)
                    .attr("y", 0)
                    .attr("rx", visradius)
                    .attr("ry", visradius);
                  split
                    .append("text")
                    .classed("ec_phase_RGBtext", true)
                    .attr("dominant-baseline", "middle")
                    .attr("text-anchor", i == 1 ? "end" : "start")
                    .attr("x", i == 1 ? ec_W_box : 0)
                    .attr("y", ec_H_split / 2)
                    .attr("fill", "black")
                    .html(`${d}`);
                });
            } else {
              let boxtext = i == 0 ? "Actual" : "Predicted";
              g.append("text")
                .html(`${boxtext}`)
                .attr("x", ec_W_box / 2)
                .attr("y", ec_W_box + 5)
                .attr("text-anchor", "middle")
                .attr("dominant-baseline", "hanging");
            }
          }),
        (update) =>
          update.each(function (clr, n) {
            const i = 3 - n;
            const g = d3.select(this);
            const rgb_clrs = [clr.r, clr.g, clr.b];
            g.select(".ec_phase_bg").attr(
              "fill",
              i == 0 || i == 3 ? clr.formatHex() : "white",
            );

            if (i == 1 || i == 2) {
              g.selectAll(".ec_phase_RGBtext")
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
        (d, i) => `translate(${arr_x_phase_1[3 - i]} ${ec_margin})`,
      )
      .attr("opacity", (d, i) => arr_a_phase_1[3 - i])
      .end();

    await phase
      .transition()
      .delay(delay * 2)
      .duration(duration)
      .attr(
        "transform",
        (d, i) => `translate(${arr_x_phase_2[3 - i]} ${ec_margin})`,
      )
      .attr("opacity", (d, i) => arr_a_phase_2[3 - i])
      .end();

    await phase
      .transition()
      .delay(delay * 2)
      .duration(duration)
      .attr(
        "transform",
        (d, i) => `translate(${arr_x_phase_0[3 - i]} ${ec_margin})`,
      )
      .attr("opacity", (d, i) => arr_a_phase_0[3 - i])
      .end();

    // Transition back in
    triggerbtn.transition().style("opacity", 1).end();
    triggerbtn.raise();
  }
}
