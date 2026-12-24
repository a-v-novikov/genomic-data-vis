import { VisCard } from "../../components/contents_viscard";
import img_jameswatson from "../../assets/ch01/james-watson.svg"

export function Chapter01Phase02() {
  const transmissibles_rows = [
    ["Huntington's disease", "Autism spectrum disorder", "Alzheimer's disease"],
    [
      "Schizo- phrenia",
      "Substance abuse disorder",
      "Down's syndrome",
      "Cancer",
    ],
    ["Depression", "Ehlers-Danlos syndrome", "Parkinson's disease"],
  ];
  return (
    <div>
      <div
        id="container_intro"
        class="w-full min-h-full flex flex-col gap-(--space-lg)"
      >
        <div class="w-[80%] h-full m-[auto] flex flex-col justify-center items-start">
          <h2>Sensitive Genes</h2>
          <p>
            Genomic data can reveal more than just appearance. Consider someone
            who's got genes that predispose them to illness, disability, or
            otherwise stigmatized traits.
          </p>
          <div class="w-full h-full flex flex-col justify-evenly max-h-[70%]">
            {transmissibles_rows.map((transmissibles) => {
              return (
                <div
                  class="w-full flex justify-center"
                  style={`height: ${100 / transmissibles_rows.length}%`}
                >
                  {transmissibles.map((t) => {
                    const t_W = 100 / transmissibles.length;

                    const allowance = 140 - 140 * 0.7;
                    const p_Left = Math.random() * 29;
                    const p_Top = Math.random() * 29;

                    return (
                      <span
                        class={`aspect-square relative p-[1%] grow-0 max-w-[200px]`}
                        style={`width: ${t_W}%;`}
                      >
                        <div
                          class="h-[70%] aspect-square bg-zinc-300 hover:bg-zinc-500 text-zinc-300 rounded-full flex grow-0 justify-center items-center text-center p-[3px]"
                          style={`margin-left: ${p_Left}%; margin-top: ${p_Top}%`}
                        >
                          {t}
                        </div>
                      </span>
                    );
                  })}
                </div>
              );
            })}
          </div>

          <p>
            While your data is anonymous, this may not seem like such a big
            deal. But let's look at a real-life case where someone's donated
            data revealed more than they wanted.
          </p>
          <p class="w-full text-center text-[2em]">↓</p>
        </div>
      </div>

      <VisCard title="James Watson" canToggle={false}>
        <div>
          <div class="flex gap-[15px]">
            <img class="w-[20%]" src={img_jameswatson}></img>
            <span class="w-[70%] flex flex-col justify-around">
              <p>
                James Watson was a well-known researcher in genetics. Upon his
                death, he donated his genomic data for research. However, he
                requested that SNPs and sequences associated with late-onset
                Alzheimer's disease (LOAsD) be redacted.
              </p>
              <p>
                Sequenced genomic data is stored like most data -- a contiguous
                sequence of bytes. In order to redact certain sections, a chunk
                of data is removed in a certain area. The number of bytes
                removed depends on where the exact SNPs that must be removed
                are, and how localized they are to a certain area in the genome.
              </p>
            </span>
          </div>
          <p style="margin-top: 15px; margin-bottom: 0px">
            Below is a representation of the entire genome sequence as a chunk
            of data. Sections of SNPs specifically associated with LOAsD are
            highlighted. You want to keep as much data avilable for research as
            possible, so try and select the smallest possible section to remove
            all evidence.
          </p>
        </div>

        <div
          id="wrap-watson-slider"
          class="h-[150px] w-full flex justify-center items-center"
        >
          <div
            id="wrap-sliders"
            class="w-[80%] relative flex justify-center items-center 
              [&>input]:pointer-events-none 
              [&>input]:w-full 
              [&>input]:absolute
              [&>input::-moz-range-thumb]:bg-white
              [&>input::-moz-range-thumb]:w-[15px]
              [&>input::-moz-range-thumb]:h-[95px]
              [&>input::-moz-range-thumb]:rounded-(--theme-border-r)
              [&>input::-moz-range-thumb]:cursor-pointer"
            style=""
          >
            <input
              class="h-[0px] z-2"
              style="pointer-events: all;"
              id="fromSlider"
              type="range"
              value="10"
              min="0"
              max="100"
            />
            <input
              class="h-[90px]"
              style={`pointer-events: all; background: linear-gradient(90deg, #6366f1 0%, red 12%, #6366f1 23%, red 42%, #6366f1 50%, red 54%, #6366f1 70%, #6366f1 100%);`}
              id="toSlider"
              type="range"
              value="40"
              min="0"
              max="100"
            />
          </div>
        </div>
      </VisCard>
    </div>
  );
}
