import type { ReactNode } from "preact/compat";
import { GLOBALHEIGHT, GLOBALHEIGHT_STR } from "../util";

export type FullCardProps = {
  children?: ReactNode;
  title?: string;
};

const STR='800'

export function FullCard({ children, title = "Title" }: FullCardProps = {}) {
  const id = "fullcard_" + title;
  return (
    <div
      id={`${id}`}
      class={`w-full flex flex-col gap-(--space-lg)`}
      style={`min-height: ${GLOBALHEIGHT}px`}
    >
      {children}
    </div>
  );
}
