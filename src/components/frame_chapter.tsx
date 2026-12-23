import * as d3 from "d3";
import { isValidElement, toChildArray } from "preact";
import { Children, useState, type ReactNode } from "preact/compat";
import { GLOBALHEIGHT, GLOBALWIDTH } from "../util";

export interface ChapterFrameProps {
  children?: ReactNode;
  number?: number;
  title?: string;
  subtitle?: string;
}

export function ChapterFrame({
  children,
  number = 0,
  title = "title",
  subtitle = "subtitle",
}: ChapterFrameProps = {}) {
  const id = "chapter_" + number.toString();

  return (
    <div
      id={id}
      class={`h-full margin-auto flex flex-col content-center justify-center chapter-opacity-fade-anim`}
      style={`width: ${GLOBALWIDTH}px; `}
    >
      <h1>{title}</h1>
      <h4>
        Chapter 0{number}: {subtitle}
      </h4>

      <div
        id={`wrap_${id}`}
        class={`mt-[17px]`}
        style={`width: ${GLOBALWIDTH}px; height: ${GLOBALHEIGHT}px`}
      >
        <div
          id={`scroller_${id}`}
          class="overflow-y-scroll w-full h-full flex flex-col gap-(--space-lg)"
        >
          {children}
        </div>
      </div>
    </div>
  );
}

// ORIGINAL LOGIC FOR PHASE SWITCH BUTTONS

// const maxChildren = toChildArray(children).length;
// const [curPhase, setCurPhase] = useState(maxChildren-1);

// {maxChildren > 1 && (
//   <div
//     id={`chapter_${number.toString()}_phasebtns`}
//     class="flex justify-end gap-(--space-sm)"
//   >
//     <button
//       class="p-(--space-sm) font-mono"
//       disabled={curPhase == 0}
//       onClick={(ev) => {
//         setCurPhase(curPhase - 1);
//       }}
//     >
//       {"<−"}
//     </button>
//     <button
//       class="p-(--space-sm) font-mono"
//       disabled={curPhase == maxChildren - 1}
//       onClick={(ev) => {
//         setCurPhase(curPhase + 1);
//       }}
//     >
//       {"−>"}
//     </button>
//   </div>
// )}
