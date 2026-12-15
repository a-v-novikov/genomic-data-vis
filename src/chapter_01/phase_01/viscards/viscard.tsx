import { signal } from "@preact/signals";
import type { ReactNode } from "preact/compat";

export type VisCardProps = {
  children?: ReactNode;
  title?: string;
};

let open_fc = signal(false);
let open_sc = signal(false);
let open_ec = signal(false);
let open_ag = signal(false);
let open_ht = signal(false);
let open_wt = signal(false);
let open_vc = signal(false);
let def = signal("false");

function getCardSignal(card: string) {
  console.log(card.toLowerCase());
  switch (card.toLowerCase()) {
    case "face":
      return open_fc;
    case "skin color":
      return open_sc;
    case "eye color":
      return open_ec;
    case "age":
      return open_ag;
    case "height":
      return open_ht;
    case "weight":
      return open_wt;
    case "voice":
      return open_vc;
    default:
      break;
  }
}

function toggleOpen(card: string) {
  let v = getCardSignal(card);
  if (v != undefined) {
    console.log("hi");
    console.log(v.value);
    v.value = !v.value;
    console.log(v.value);
  }
}

export function VisCard({ children, title = "title" }: VisCardProps = {}) {
  return (
    <div
      id={`viscard_${title}`}
      class="w-[calc(100% - 88px)] h-max  flex p-[22px] mx-[22px] flex-col bg-(--theme-gray-0) border-[1px] border-[var(--theme-gray-05)] border-solid rounded-(--theme-border-r)"
    >
      <div
        class="w-full flex justify-between"
        onClick={() => {
          console.log("Clicked " + title + " viscard");
          toggleOpen(title);
        }}
      >
        <h2 class="capitalize">{title}</h2>
        <h2>{getCardSignal(title)!.value ? "−" : "+"}</h2>
      </div>

      {getCardSignal(title)!.value && (
        <div id={`viscont_${title}`} class="p-(--space-md)">
          {children}
        </div>
      )}
    </div>
  );
}
