import { signal } from "@preact/signals";
import * as d3 from "d3";

export function VisContHeight() {
  // Parameters ----------------------------------------------------
  const hgif_W = 500;
  const hgif_H = (hgif_W / 4) * 3;
  const hgif_margin = 35;
  const hgif_margin_T = 0;
  const hgif_margin_B = 0;

  const h_m = 160;
  const h_SD = 8;
  const h_min = h_m - 3 * h_SD;
  const h_max = h_m + 3 * h_SD;
  const h_allowance = 10;

  const slider_W = 20;
  const slider_H =
    ((hgif_H - hgif_margin_T) / (h_max - h_min + 2 * h_allowance)) *
    (h_max - h_min);
  const slider_margin = 30;
  const slider_tape_bottom =
    ((hgif_H - hgif_margin) / (h_max - h_min + 2 * h_allowance)) * h_allowance;

  const scalefactor_silhouette = 0.9 * (hgif_W / 600);
  const silhouette_W = 150 / scalefactor_silhouette;

  const hgif_Y = d3
    .scaleLinear()
    .domain([h_min - h_allowance, h_max + h_allowance])
    .range([hgif_H - hgif_margin_B, hgif_margin_T]);

  const hgif_X = d3
    .scaleLinear()
    .domain([h_min, h_max])
    .range([hgif_margin, hgif_W - hgif_margin]);

  const height_o = signal(160);
  const height_p = signal(160);

  const tapeclr1 = d3.color("#60A5FA")!.formatHex();
  const tapeclr2 = d3.color("#60A5FA")!.brighter(0.5).formatHex();

  let scalefactor = 1.3;
  let slider_W_full = slider_W + 2 * slider_margin;

  return (
    <div>
      <div id="preamble-height">
        <p>
          Height is primarily predicted using SNPs and sex. Age and genomic PCs
          also play a role.
        </p>
        <p>
          Height is one of the more predictable traits, achieving a strong
          correlation.
        </p>
        <p>
          Play around with the height of the character on the left. How much
          variation is there in the height of the character on the right?
        </p>
      </div>

      <div
        id="wrapper_height_vis"
        class="flex m-auto justify-around border-y-solid border-y-[8px] border-y-[whitesmoke] p-(--space-sm) gap-(--space-md) w-min flex-col"
      >
        <div class="p-[5px] font-[1.2em]">
          For an actual height of {height_o.value} cm...
        </div>
        <div class="w-min flex">
          <div
            id="wrapper-height-slider"
            class="relative"
            style={`width: ${slider_W + 2 * slider_margin}px;  height: ${hgif_H}px;`}
          >
            <style>
              {`#height-slider::-moz-range-thumb {
                appearance: none;
                height: ${slider_W + 2}px;
                width: 10px;
                margin-top: 0px;
                opacity: 1;
                background: gray;
                border: 0px;
                border-radius: 2px;
                cursor: grab;
            }
            #height-slider::-moz-range-track {
                appearance: none;
                height: 4px;
                margin-top: 0px;
                opacity: 1;
                background-color: lightgray;
                border: 0px;
            }
            #height-slider::-moz-range-progress {
                appearance: none;
                height: ${slider_W}px;
                margin-top: 0px;
                opacity: 1;
                background-image: repeating-linear-gradient(
                    90deg,
                    ${tapeclr1}  0,
                    ${tapeclr1}  ${slider_W}px,
                    ${tapeclr2} ${slider_W}px,
                    ${tapeclr2}  ${slider_W * 2}px
                );
                background-position: left top;
                background-attachment: fixed;
                border: 0px;
            }`}
            </style>

            <svg class="absolute" height={hgif_H} width={slider_W_full}>
              <g
                transform={`translate(${slider_margin} ${hgif_H - slider_tape_bottom})`}
              >
                <rect
                  id="svg_27"
                  height={`${slider_W}`}
                  width={`${slider_W}`}
                  y={`${0 * slider_W}`}
                  x="0"
                  fill={`${tapeclr2}`}
                />
                <rect
                  id="svg_28"
                  height={`${slider_W}`}
                  width={`${slider_W}`}
                  y={`${1 * slider_W}`}
                  x="0"
                  fill={`${tapeclr1}`}
                />
                <rect
                  id="svg_29"
                  height={`${slider_W}`}
                  width={`${slider_W}`}
                  y={`${2 * slider_W}`}
                  x="0"
                  fill={`${tapeclr2}`}
                />
                <rect
                  id="svg_30"
                  height={`${slider_W}`}
                  width={`${slider_W}`}
                  y={`${3 * slider_W}`}
                  x="0"
                  fill={`${tapeclr1}`}
                />
              </g>
              <g
                transform={`
                    translate(${(slider_W_full - 30 * scalefactor) / 2} ${hgif_H - 40 * scalefactor})
                    translate(${15 * scalefactor} ${20 * scalefactor})
                    scale(${scalefactor})
                    translate(-15 -20)`}
              >
                <rect
                  id="svg_20"
                  height="34"
                  width="25"
                  y="3"
                  x="2.5"
                  fill={`${tapeclr1}`}
                  rx="2"
                  ry="2"
                />
                <rect
                  id="svg_16"
                  height="40"
                  width="4"
                  y="0"
                  x="0"
                  fill="#333333"
                  rx="2"
                  ry="2"
                />
                <rect
                  id="svg_19"
                  height="40"
                  width="4"
                  y="0"
                  x="26"
                  fill="#333333"
                  rx="2"
                  ry="2"
                />
                <rect
                  id="svg_18"
                  height="4"
                  width="30"
                  y="36"
                  x="0"
                  fill="#333333"
                  rx="2"
                  ry="2"
                />
                <rect
                  id="svg_21"
                  height="15"
                  width="30"
                  y="16.5"
                  x="0"
                  fill="#333333"
                  rx="2"
                  ry="2"
                />
                <rect
                  id="svg_22"
                  height="15"
                  width="11"
                  y="16.5"
                  x="13"
                  fill="#4c4c4c"
                  rx="2"
                  ry="2"
                />
                <rect
                  id="svg_23"
                  height="9"
                  width="7"
                  y="4.5"
                  x="11.5"
                  fill="#4c4c4c"
                  rx="2"
                  ry="2"
                />
                <rect
                  id="svg_24"
                  height="1.3"
                  width="4.5"
                  y="5.8"
                  x="12.75"
                  fill={`${tapeclr1}`}
                  rx="2"
                  ry="2"
                />
                <rect
                  id="svg_25"
                  height="1.3"
                  width="3"
                  y="8.56"
                  x="13.5"
                  fill={`${tapeclr1}`}
                  rx="2"
                  ry="2"
                />
                <rect
                  id="svg_26"
                  height="1.3"
                  width="1.5"
                  y="11"
                  x="14.25"
                  fill={`${tapeclr1}`}
                  rx="2"
                  ry="2"
                />
              </g>
            </svg>

            <input
              id="height-slider"
              type="range"
              min={h_min}
              max={h_max}
              value={(h_min + h_max) / 2}
              style={`    
                transform: rotate(270deg);
                margin: 0;
                height: ${slider_W}px;
                width: ${slider_H}px;
                position: absolute;
                bottom: ${slider_tape_bottom + (slider_H / 2 - slider_W / 2)}px;
                left: calc(50% - ${slider_H / 2}px);
                `}
            ></input>

            <svg height={hgif_H} width={hgif_W}>
              <g transform={`translate(${hgif_W - hgif_margin},0)`}></g>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );

  // // Height gif plot
  // const svg_height_gif = wrapper_hgif.append("svg")
  //     .attr("width", hgif_W)
  //     .attr("height", hgif_H)

  // svg_height_gif
  // .append("g")
  //     .attr("transform", `translate(${hgif_W - hgif_margin},0)`)
  //     .call(d3.axisRight(hgif_Y))

  // // Adding the silhouettes
  // // Height change will be done via transform translate
  // // Actual
  // const hgif_silhouette_actual = svg_height_gif
  //     .append("g")
  //     .attr("id", "hgif-silhouette-actual")
  //     .attr("transform", `translate(0 ${hgif_Y(160)}) scale(${scalefactor_silhouette})`)

  // hgif_silhouette_actual.append("path")
  //     .attr("stroke", "black")
  //     .attr("fill", "white")
  //     .attr("stroke-width", "4")
  //     .attr("d", `
  //         M ${116 * scalefactor_silhouette} 0
  //         m ${hgif_margin / scalefactor_silhouette} 105
  //         c36.408,0,43.7,-28.298,43.7,-43.732
  //         v-14.928
  //         c0,-15.434,-7.292,-43.724,-43.7,-43.724
  //         c-36.408,0,-43.699,28.29,-43.699,43.724
  //         v14.928
  //         c0,15.434,7.291,43.732,43.699,43.732z
  //         m109.724,95.408
  //         l-33.502,-54.597
  //         c-9.812,-16.012,-22.516,-28.507,-40.535,-28.507
  //         h-27.463h-39.106
  //         c-29.406,0,-53.24,25.255,-53.24,56.404
  //         v162.192
  //         v171.716
  //         h149.858
  //         v-248.099
  //         v-40.857
  //         l29.47,34.048
  //         l55.89,-38.978
  //         v-32.932
  //         l-40.214,19.61z
  //     `)

  // const hgif_silhouette_predicted = svg_height_gif
  //     .append("g")
  //     .attr("id", "hgif-silhouette-predicted")
  //     .attr("transform", `translate(0 ${hgif_Y(160)}) scale(${scalefactor_silhouette}) scale(-1,1)`)

  // hgif_silhouette_predicted.append("path")
  //     .attr("stroke", "black")
  //     .attr("fill", "white")
  //     .attr("stroke-width", "4")
  //     .attr("d", `
  //         M ${116 * scalefactor_silhouette} 0
  //         m -${(hgif_W - hgif_margin * 2) / scalefactor_silhouette} 105
  //         c36.408,0,43.7,-28.298,43.7,-43.732
  //         v-14.928
  //         c0,-15.434,-7.292,-43.724,-43.7,-43.724
  //         c-36.408,0,-43.699,28.29,-43.699,43.724
  //         v14.928
  //         c0,15.434,7.291,43.732,43.699,43.732z
  //         m109.724,95.408
  //         l-33.502,-54.597
  //         c-9.812,-16.012,-22.516,-28.507,-40.535,-28.507
  //         h-27.463h-39.106
  //         c-29.406,0,-53.24,25.255,-53.24,56.404
  //         v162.192
  //         v171.716
  //         h149.858
  //         v-248.099
  //         v-40.857
  //         l29.47,34.048
  //         l55.89,-38.978
  //         v-32.932
  //         l-40.214,19.61z
  //     `)

  // const hgif_btmtext = wrapper_height.append("div")
  //     .attr("id", "hgif-btmtext")
  //     .attr("style", "font-size: 1.2em; padding: 5px; justify-self: end; text-align: right;")
  //     .html("...the predicted height could be 160cm")

  // // console.log(height_slider.property("value"))
  // // console.log(hgif_Y(height_slider.property("value")-160))

  // // Loop gifs for weight and height
  // height_slider.on("input", ()=> {
  //     // pause = true
  //     hgif_silhouette_actual.attr("transform", `
  //     translate(0 ${hgif_Y(height_slider.property("value"))})
  //     scale(${scalefactor_silhouette})`)
  //     hgif_toptext.html(`For an actual height of ${height_slider.property("value")}cm...`)
  //     hgif_silhouette_predicted.attr("fill", "lightgray")
  // })

  // height_slider.on("change", ()=> {
  //     // pause = false
  //     hgif_silhouette_predicted.attr("fill", "white")
  // })

  // }

  // var v_old = 160
  // async function loopvis_height() {
  // while (true) {
  //     const val = d3.select("#height-slider").property("value")

  //     const v_std = (val - m_height_F) / SD_height_F
  //     const v_new_std = correlatedValue(v_std, r2_height_model5)
  //     const v_new = Math.trunc(v_new_std * SD_height_F + m_height_F)
  //     d3.select("#hgif-btmtext").html(`...the predicted height could be ${v_new}cm`)

  //     const duration_total = 2500
  //     const delay_min = 1000
  //     const duration = (duration_total - delay_min) * Math.min(1, (Math.abs((v_old - v_new) / SD_height_F * 3)))

  //     await d3
  //     .select("#hgif-silhouette-predicted")
  //         .transition()
  //         .duration(duration)
  //         .attr("transform", `
  //             translate(0 ${hgif_Y(v_new)})
  //             scale(${scalefactor_silhouette})
  //             scale(-1,1)`)
  //         .transition()
  //         .delay(duration_total - duration)
  //         .attr("fill", "white")
  //         .end();

  //     v_old = v_new
  // }
  // }
}

// class HeightVis extends Component {
//     render(props?: Readonly<Attributes & { children?: ComponentChildren; ref?: Ref<any> | undefined }> | undefined, state?: Readonly<{}> | undefined, context?: any): ComponentChildren {

//     const margin = {top: 10, right: 20, bottom: 20, left: 30};
//     const width = 500;
//     const height = 300;

//     const x = d3.scaleLinear()
//         .domain([0, d3.max(data, d => d.x)])
//         .range([margin.left, width - margin.right]);

//     const y = d3.scaleLinear()
//         .domain([0, d3.max(data, d => d.y)])
//         .range([height - margin.bottom, margin.top]);

//     return htm`
//       <svg width=${width} height=${height}>
//         <path
//           fill="none"
//           stroke="#33C7FF"
//           stroke-width="2"
//           d=${d3.line().x(d => x(d.x)).y(d => y(d.y))(data)} />
//         <g
//           transform="translate(${margin.left},0)"
//           ref=${g => d3.select(g).call(d3.axisLeft(y))} />
//         <g
//           transform="translate(0,${height - margin.bottom})"
//           ref=${g => d3.select(g).call(d3.axisBottom(x))} />
//       </svg>
//     `;

//     }

// }
