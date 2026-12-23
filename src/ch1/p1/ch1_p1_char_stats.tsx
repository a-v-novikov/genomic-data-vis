// DEFINING POSSIBLE CHARACTER TRAITS

import * as d3 from "d3";

// sc
export const sc_optns = [
  d3.rgb("#EBBD9A"),
  d3.rgb("#AB6C48"),
  d3.rgb("#713A1A"),
  d3.rgb("#441B0E"),
];

// ec
export const ec_optns = [
  d3.rgb("#add8e6"),
  d3.rgb("#74b72e"),
  d3.rgb("#b39135"),
  d3.rgb("#a0522d"),
];

// eye color
export const ec_corr_R = 0.8; // Appendix pg. 15
export const ec_corr_G = 0.82;
export const ec_corr_B = 0.8;

export const ec_m_R = 50; // Placeholder
export const ec_m_G = 50;
export const ec_m_B = 50;

export const ec_stddev_R = 10; // Placeholder
export const ec_stddev_G = 8;
export const ec_stddev_B = 16;

// age
export const ag_min = 18;
export const ag_max = 80;
export const ag_m = (ag_min + ag_max) * 0.5;
export const ag_SD = 30;

// HEIGHT
// SOURCE: Lippert et al. appendix figure S19 on page 21
// In Lippert's paper annex we see observed height is distributed roughly normally, mean around 166cm
// Since pop. sample was from LA, our height model will use US height distribution stats:
// https://heightpercentile.com/height-statistics/: Mean of 169cm, SD of 8cm
// Y is distributed normally too, although combining predicted height for both sexes leads to a bimodal distribution.

// Using to randomly generate: https://ourworldindata.org/human-height#height-is-normally-distributed
export const m_height = 169;
export const SD_height = 8;
export const r2_height_model1 = 0.021;
export const r2_height_model2 = 0.44;
export const r2_height_model3 = 0.5;
export const r2_height_model4 = 0.53;
export const r2_height_model5 = 0.53;
export const m_height_F = 164.7;
export const SD_height_F = 7.07;
export const r2_height_model1_F = 0.0058;
export const r2_height_model2_F = 0.12;
export const r2_height_model3_F = 0.2;
export const r2_height_model4_F = 0.2;
export const m_height_M = 178.4;
export const SD_height_M = 7.59;
export const r2_height_model1_M = -0.0084;
export const r2_height_model2_M = 0.036;
export const r2_height_model3_M = 0.065;
export const r2_height_model4_M = 0.065;
export const ht_min = 120;
export const ht_max = 190;
export const ht_m = 178.4;
export const ht_SD = 7.59;

// weight
export const wt_m = 85;
export const wt_SD = 10;
export const r2_weight_model4_M = 0.065;
export const wt_min = 50;
export const wt_max = 110;
