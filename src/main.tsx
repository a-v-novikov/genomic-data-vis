import { signal } from "@preact/signals";
import { toChildArray } from "preact";
import { useEffect, useState, type ReactNode } from "preact/compat";

export interface MainProps {
  children?: ReactNode;
}

const timeline_seen = "var(--color-zinc-300)";
const timeline_news = "var(--color-zinc-200)";

export function Main({ children }: MainProps = {}) {
  const numCh = children ? toChildArray(children).length : 1;
  const [currentCh, setCurrentCh] = useState(2);

  useEffect(() => {
    const handleKeyDown = async (ev: { key: string }) => {
      console.log(ev.key)
      switch (ev.key) {
        case "ArrowRight":
          if (currentCh < numCh - 1) {
            setCurrentCh(currentCh + 1);
            console.log("KeyDown changed currentCh to " + (currentCh + 1));
          }
          break;
        case "ArrowLeft":
          if (currentCh > 0) {
            setCurrentCh(currentCh - 1);
            console.log("KeyDown changed currentCh to " + (currentCh - 1));
          }
          break;
        default:
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentCh]);

  return (
    <span class="w-max h-full px-(--space-3x) pb-(--space-3x) m-auto flex flex-col justify-end content-center">
      <span class="w-full min-h-(--space-3x) flex  items-center justify-between">
        <span
          class="w-full flex justify-between items-center h-[6px] rounded-[5px]"
          style={`background-image: linear-gradient(to right, 
              ${timeline_seen} 0%,
              ${timeline_seen} ${(100 * currentCh) / Math.max(1, numCh - 1)}%, 
              ${timeline_news} ${(100 * currentCh) / Math.max(1, numCh - 1)}%, 
              ${timeline_news} 100%)`}
        >
          {toChildArray(children).map((child, i) => {
            return (
              <>
                <button
                  class={`h-[16px] w-[16px] rounded-[8px] p-[4px]`}
                  style={`background-color: ${currentCh >= i ? timeline_seen : timeline_news}`}
                  onClick={(ev) => {
                    setCurrentCh(i);
                  }}
                >
                  {currentCh == i && (
                    <div class="h-full w-full rounded-full bg-zinc-100 "></div>
                  )}
                </button>
              </>
            );
          })}
        </span>
      </span>
      <span class="w-full h-full flex bg-white items-center justify-center px-[120px] py-[80px]">
        {toChildArray(children).map((child, i) => {
          return <div style={`display: ${currentCh == i? "flex": "none"}`}>
            {child}
          </div>
        })}
      </span>
    </span>
  );
}
