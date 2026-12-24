import { signal } from "@preact/signals";
import * as d3 from "d3";
import { useState } from "preact/hooks";
import { FullCard } from "../../components/contents_fullcard";
import { correlatedValue } from "../../util";
import {
  char_sc,
  char_ec,
  char_ht,
  char_wt,
  char_ag,
  predict_sc,
} from "./ch1_p1_char_state";
import {
  ec_corr_R,
  ec_corr_G,
  ec_corr_B,
  ec_m_R,
  ec_stddev_R,
  ec_m_G,
  ec_stddev_G,
  ec_m_B,
  ec_stddev_B,
  m_height_M,
  SD_height_M,
  r2_height_model4_M,
  wt_m,
  wt_SD,
  r2_weight_model4_M,
  ag_m,
  ag_SD,
} from "./ch1_p1_char_stats";
import { CharSVG } from "./ch1_p1_char_svg";
import img_fightcloud from "../../assets/ch01/p1/fight-cloud.gif"

export function Concl() {
  const visw = 200;

  const [predicted_sc, set_predicted_sc] = useState(char_sc.value);
  const [predicted_ec, set_predicted_ec] = useState(char_ec.value);
  const [predicted_ht, set_predicted_ht] = useState(char_ht.value);
  const [predicted_wt, set_predicted_wt] = useState(char_wt.value);
  const [predicted_ag, set_predicted_ag] = useState(char_ag.value);

  return (
    <FullCard title="Ch01_Concl">
      <div class="w-[80%] h-full m-[auto] flex flex-col justify-center items-start">
        <h2>Predict!</h2>
        <p>
          Now, let's see what trait predictions can look like. While we don't
          have access to your persona's genomic data, we do have information
          about the correlations and error we can expect to see in predicting
          certain traits. You will see a
          <strong>representative simulation</strong> based on these, so that you
          can compare them.
        </p>
        <p>Press the button to try it.</p>
        <div class="flex justify-between self-center w-[70%] h-max relative mt-[30px]">
          <div
            id="wrapper_concl_actual"
            class="flex flex-col items-center gap-[5px]"
          >
            <CharSVG width={visw}></CharSVG>
            <span>{char_ht} cm tall</span>
            <span>{char_wt} kgs</span>
            <span>{char_ag} years old</span>
          </div>
          <div
            id="wrapper_concl_predic"
            class="flex flex-col items-center gap-[5px]"
          >
            <CharSVG width={visw}></CharSVG>
            <span>{predicted_ht} cm tall</span>
            <span>{predicted_wt} kgs</span>
            <span>{predicted_ag} years old</span>
          </div>
          <div
            id="cover"
            class="absolute top-[-52px] right-[-65px] h-[115%] opacity-[0]"
          >
            <img src={img_fightcloud} class="h-[110%]"></img>
          </div>
        </div>
        <button
          id="simulatepredict"
          class="p-[10px] self-center mt-[30px] font-[1em]"
          onClick={(ev) => {
            console.log("smiluating");
            let btn = d3.select("#simulatepredict");
            let cover = d3.select("#cover");
            btn.property("disabled", true);

            let sc_new = d3.rgb(70, 70, 70);
            let ec_new = d3.rgb(255, 0, 0);
            let ht_new = 0;
            let wt_new = 0;
            let ag_new = 0;

            // TRANSITION INTO SHIFT
            btn.transition().duration(500).style("opacity", "0").end();
            cover
              .transition()
              .duration(500)
              .style("opacity", "1")
              .end()
              .then(async () => {
                // skin color
                const cur_sc = char_sc.value;
                sc_new = await predict_sc(cur_sc);

                const ec_delta_R = correlatedValue(0, ec_corr_R); // Assume distr for each is std nrml
                const ec_delta_G = correlatedValue(0, ec_corr_G);
                const ec_delta_B = correlatedValue(0, ec_corr_B);

                ec_new = d3
                  .rgb(
                    char_ec.value.r +
                      Math.trunc(ec_m_R + ec_stddev_R * ec_delta_R),
                    char_ec.value.g +
                      Math.trunc(ec_m_G + ec_stddev_G * ec_delta_G),
                    char_ec.value.b +
                      Math.trunc(ec_m_B + ec_stddev_B * ec_delta_B),
                  )
                  .clamp();

                // d3.select("#wrapper_concl_predic")
                //   .selectAll("#eyes_color")
                //   .transition()
                //   .delay(1000)
                //   .attr("fill", predicted_ec.value.formatHex());

                // height
                const ht_std = (char_ht.value - m_height_M) / SD_height_M;
                const ht_new_std = correlatedValue(ht_std, r2_height_model4_M);
                ht_new = Math.trunc(ht_new_std * SD_height_M + m_height_M);
                console.log(ht_new);

                // weight
                const wt_std = (char_wt.value - wt_m) / wt_SD;
                const wt_new_std = correlatedValue(wt_std, r2_weight_model4_M);
                wt_new = Math.trunc(wt_new_std * wt_SD + wt_m);
                console.log(wt_new);

                // age
                const ag_std = (char_ag.value - ag_m) / ag_SD;
                const ag_new_std = correlatedValue(ag_std, 0.53);
                ag_new = Math.trunc(ag_new_std * ag_SD + ag_m);
                console.log(ag_new);

                // Set all variables
                set_predicted_sc(sc_new);
                d3.select("#wrapper_concl_predic")
                  .selectAll("#hair, #face")
                  .attr("fill", predicted_sc.formatHex());

                set_predicted_ec(ec_new);
                d3.select("#wrapper_concl_predic")
                  .selectAll("#eye_color")
                  .attr("fill", predicted_ec.formatHex());

                set_predicted_ht(ht_new);
                console.log(predicted_ht);

                set_predicted_wt(wt_new);

                set_predicted_ag(ag_new);
              });

            // TRANSITION BACK WITH DELAY
            cover
              .transition()
              .delay(2500)
              .duration(500)
              .style("opacity", "0")
              .end();
            btn
              .transition()
              .delay(2500)
              .duration(500)
              .style("opacity", "1")
              .end();
            btn.property("disabled", false);
          }}
        >
          Simulate a prediction
        </button>
      </div>
    </FullCard>
  );
}
