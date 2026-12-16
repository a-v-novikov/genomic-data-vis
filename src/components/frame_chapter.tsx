import * as d3 from "d3";
import { isValidElement, toChildArray } from "preact";
import { Children, useState, type ReactNode } from "preact/compat";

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
  const maxChildren = toChildArray(children).length;
  const [curPhase, setCurPhase] = useState(maxChildren-1);
  const id = "chapter_" + number.toString();

  return (
    <div
      id={id}
      class="w-[1100px] h-full margin-auto flex flex-col content-center chapter-opacity-fade-anim"
    >
      <h1>{title}</h1>
      <h4>
        Chapter 0{number}: {subtitle}
      </h4>
      {toChildArray(children).map((child, i) => {
        return curPhase == i && child;
      })}

      {maxChildren > 1 && (
        <div
          id={`chapter_${number.toString()}_phasebtns`}
          class="flex justify-end gap-(--space-sm)"
        >
          <button
            class="p-(--space-sm) font-mono"
            disabled={curPhase == 0}
            onClick={(ev) => {
              setCurPhase(curPhase - 1);
            }}
          >
            {"<−"}
          </button>
          <button
            class="p-(--space-sm) font-mono"
            disabled={curPhase == maxChildren - 1}
            onClick={(ev) => {
              setCurPhase(curPhase + 1);
            }}
          >
            {"−>"}
          </button>
        </div>
      )}
    </div>
  );
}
