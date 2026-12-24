import { type ReactNode } from "preact/compat";
import { useState } from "preact/hooks";
import {
  char_ag,
  char_ht,
  char_sc,
  char_wt,
  set_char_ag,
  set_char_ec,
  set_char_ht,
  set_char_sc,
  set_char_wt,
  shuffle_char_fc,
} from "./ch1_p1_char_state.tsx";
import { CharSVG } from "./ch1_p1_char_svg.tsx";
import {
  ag_min,
  ag_max,
  ht_min,
  ht_max,
  wt_min,
  wt_max,
  sc_optns,
  ec_optns,
} from "./ch1_p1_char_stats.tsx";
import { FullCard } from "../../components/contents_fullcard.tsx";
import img_pencil from "../../assets/ch01/p1/pencil.svg"

const swatch_size: number = 30;
const r_traits = [
  {
    sig: char_ag,
    sig_setter: set_char_ag,
    lbl: "years old",
    min: ag_min,
    max: ag_max,
  },
  {
    sig: char_ht,
    sig_setter: set_char_ht,
    lbl: "cm tall",
    min: ht_min,
    max: ht_max,
  },
  {
    sig: char_wt,
    sig_setter: set_char_wt,
    lbl: "kg",
    min: wt_min,
    max: wt_max,
  },
];

export function Intro() {
  const [editmode, setEditMode] = useState(false);

  const toggleEditMode = () => {
    setEditMode(!editmode);
  };

  type CharEditProps = {
    id?: string;
    children?: ReactNode;
  };
  function CharEdit({ id, children }: CharEditProps = {}) {
    return (
      <div
        id={id}
        class="flex flex-col my-[50px] justify-between"
        style={`opacity: ${editmode ? 1 : 0}`}
      >
        {children}
      </div>
    );
  }

  type TraitPickerProps = {
    children?: ReactNode;
  };
  function TraitPicker({ children }: TraitPickerProps = {}) {
    return <div class="min-w-[110px] flex gap-[3px]">{children}</div>;
  }

  return (
    <FullCard title="Ch01Intro">
      <div class="w-[80%] h-full m-[auto] flex flex-col justify-center items-start">
        <h2>Pick Your Persona</h2>
        <p>
          This is your avatar, a recent donor of genomic data. Their identity
          has been kept completely secret, but we have gained access to their
          genome. We'll be trying to predict their features, so edit the
          appearance to your liking.
        </p>

        <div class="flex self-center">
          <CharEdit id="charedit_L">
            <TraitPicker>
              <button class="w-full rounded-[5px]" onClick={shuffle_char_fc}>
                shuffle face
              </button>
            </TraitPicker>
            <TraitPicker>
              {sc_optns.map((sc, i) => {
                const style_str = `background-color: ${sc.formatHex()}; height: ${swatch_size}px; width: ${swatch_size}px; border-radius: 15%;`;
                return (
                  <button
                    style={style_str}
                    onClick={(ev) => {
                      set_char_sc(sc);
                    }}
                  ></button>
                );
              })}
            </TraitPicker>
            <TraitPicker>
              {ec_optns.map((ec, i) => {
                const style_str = `background-color: ${ec.formatHex()}; height: ${swatch_size}px; width: ${swatch_size}px; border-radius: 15%;`;
                return (
                  <button
                    style={style_str}
                    onClick={(ev) => {
                      set_char_ec(ec);
                    }}
                  ></button>
                );
              })}
            </TraitPicker>
          </CharEdit>

          <div class="w-[360px] my-[10px] relative">
            <div
              id="charedit"
              class="w-max m-[auto] flex flex-col"
              onClick={toggleEditMode}
            >
              <CharSVG width={200}></CharSVG>
              <div
                class="self-end relative h-[38px] w-[38px] bg-(--theme-gray-05) p-[4px] rounded-(--theme-border-r) hover:cursor-pointer hover:bg-(--theme-gray-10)"
                // onClick={toggleEditMode}
              >
                <img
                  src={img_pencil}
                  alt=""
                  style="opacity: 0.7"
                />
              </div>
            </div>
          </div>

          <CharEdit id="charedit_R">
            {r_traits.map((tr, i) => {
              return (
                <TraitPicker>
                  <span class="text-[0.95em] w-[100px] text-center">
                    {tr.sig.value} {tr.lbl}
                  </span>
                  <button
                    class="h-[20px] w-[20px]"
                    onClick={() => {
                      if (tr.sig.value > tr.min) {
                        tr.sig_setter(tr.sig.value - 1);
                      }
                    }}
                    disabled={tr.sig.value == tr.min}
                  >
                    {"−"}
                  </button>
                  <button
                    class="h-[20px] w-[20px]"
                    onClick={() => {
                      if (tr.sig.value < tr.max) {
                        tr.sig_setter(tr.sig.value + 1);
                      }
                    }}
                    disabled={tr.sig.value == tr.max}
                  >
                    {"+"}
                  </button>
                </TraitPicker>
              );
            })}
          </CharEdit>
        </div>

        <p>
          Once you're happy with your avatar, keep scrolling to explore the
          chapter.
        </p>
      </div>
    </FullCard>
  );
}
