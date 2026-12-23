import type React from "preact/compat";
import { useState, type ReactNode } from "preact/compat";

type StatProps = {
  children?: ReactNode;
  hoverText?: string;
};

export function Stat({ children, hoverText = "" }: StatProps = {}) {
  const [visible, setVisible] = useState(false);

  return (
    <span
      class="text-inherit border-b-[3px] border-dashed border-(--theme-blue)/50 relative [&>span]:invisible hover:[&>span]:visible"
     
    >
      {children}
      <span class="w-full p-(--spacing-sm) absolute bottom-[100%] left-0 bg-zinc-100 rounded-(--theme-border-r)">{hoverText}</span>
    </span>
  );
}
