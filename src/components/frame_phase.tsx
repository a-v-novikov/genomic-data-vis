import type { ReactNode } from "preact/compat";

export interface PhaseFrameProps {
  children?: ReactNode;
  number?: number;
}

export function PhaseFrame({
  children,
  number = 0,
}: PhaseFrameProps = {}) {
  return (
   <div id={`phase_${number}`} class="w-[1100px] h-[650px] mt-[17px]">
    {children}
   </div>
  );
}
