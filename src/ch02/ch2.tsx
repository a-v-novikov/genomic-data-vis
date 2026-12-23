import { ChapterFrame } from "../components/frame_chapter";
import { Chapter02Phase01 } from "./p1/ch2_p1_linkagemethods";
import { Chapter02Phase02 } from "./p2/ch2_p2_breadcrumb";

export function Chapter02() {
  return (
    <ChapterFrame
      number={2}
      title="What can be used to tie you to your genomic data?"
      subtitle="Identification"
    >
      <div class="w-full">
        <p>Genomic data used for research is de-identified.</p>
        <div class="w-full flex flex-col p-(--space-lg) gap-(--space-lg)">
          <div class="w-full flex gap-(--space-lg) items-center">
            <span class="w-[50%]">
              <h3>Anonymization</h3>
              is the process of removing all possibly identifying data from an
              entry.
            </span>
            <span class="w-[50%]">
              <h3>De-identification</h3>
              is the process of removing the most identifying data (name) from
              an entry, while retaining relevant demographics data.
            </span>{" "}
          </div>
          <div class="w-full flex gap-4 items-center">
            <span class="w-[50%] h-[350px]">
              <svg class="w-full h-full" viewBox="0 0 440 280">
                <g
                  transform="translate(220, 140) scale(0.9)"
                  style="transition: 1s cubic-bezier(0.4, 0, 0.2, 1);"
                >
                  <rect
                    x="-220"
                    y="-140"
                    width="440"
                    height="280"
                    rx="16"
                    fill="#fff"
                    stroke="#eee"
                    stroke-width="2"
                  ></rect>
                  <g transform="translate(-190, -110)">
                    <circle r="45" fill="#f8f8f8"></circle>
                  </g>
                  <text
                    id="id-name"
                    x="-85"
                    y="-80"
                    style="font-weight: 900; font-size: 22px;"
                    fill="#111"
                  >
                    PARTICIPANT #8659
                  </text>
                  <g transform="translate(-200, 50)">
                    <text
                      style="font-size: 10px; font-weight: bold;"
                      fill="#534AB7"
                    >
                      PUBLIC GENOMIC DATA:
                    </text>
                    <text
                      y="20"
                      style="font-family: monospace; font-size: 11px;"
                      fill="#777"
                    >
                      ATGCGGTACGTTA...
                    </text>
                    <rect
                      x="-10"
                      y="-15"
                      width="410"
                      height="50"
                      fill="none"
                      stroke="#534AB7"
                      stroke-dasharray="4,4"
                    ></rect>
                  </g>
                </g>
              </svg>
            </span>
            <span class="w-[50%] h-[350px]">
              <svg class="w-full h-full" viewBox="0 0 440 280">
                <g
                  transform="translate(220, 140) scale(0.9)"
                  style="transition: 1s cubic-bezier(0.4, 0, 0.2, 1);"
                >
                  <rect
                    x="-220"
                    y="-140"
                    width="440"
                    height="280"
                    rx="16"
                    fill="#fff"
                    stroke="#eee"
                    stroke-width="2"
                  ></rect>
                  <g transform="translate(-190, -110)">
                    <circle r="45" fill="#f8f8f8"></circle>
                  </g>
                  <text
                    id="id-name"
                    x="-85"
                    y="-80"
                    style="font-weight: 900; font-size: 22px;"
                    fill="#111"
                  >
                    PARTICIPANT #8659
                  </text>
                  <g transform="translate(-85, -45)">
                    <text
                      style="font-size: 9px; font-weight: bold;"
                      fill="#bbb"
                    >
                      DATE OF BIRTH
                    </text>
                    <text x="85" style="font-size: 11px; font-weight: 600;">
                      AUG 14, 1978
                    </text>
                  </g>
                  <g transform="translate(-85, -20)">
                    <text
                      style="font-size: 9px; font-weight: bold;"
                      fill="#bbb"
                    >
                      GENDER
                    </text>
                    <text x="85" style="font-size: 11px; font-weight: 600;">
                      FEMALE
                    </text>
                  </g>
                  <g transform="translate(-85, 5)">
                    <text
                      style="font-size: 9px; font-weight: bold;"
                      fill="#bbb"
                    >
                      ZIP
                    </text>
                    <text x="85" style="font-size: 11px; font-weight: 600;">
                      02138
                    </text>
                  </g>
                  <g transform="translate(-200, 50)">
                    <text
                      style="font-size: 10px; font-weight: bold;"
                      fill="#534AB7"
                    >
                      PUBLIC GENOMIC DATA:
                    </text>
                    <text
                      y="20"
                      style="font-family: monospace; font-size: 11px;"
                      fill="#777"
                    >
                      ATGCGGTACGTTA...
                    </text>
                    <rect
                      x="-10"
                      y="-15"
                      width="410"
                      height="50"
                      fill="none"
                      stroke="#534AB7"
                      stroke-dasharray="4,4"
                    ></rect>
                  </g>
                </g>
              </svg>
            </span>
          </div>
        </div>
      </div>
      <Chapter02Phase01></Chapter02Phase01>
      <div class="w-full">
        <p>
          Sweeney et al. demonstrated how many of {579} participants were able
          to be identified by each of the three metrics.
        </p>
      </div>
      <Chapter02Phase02></Chapter02Phase02>
    </ChapterFrame>
  );
}
