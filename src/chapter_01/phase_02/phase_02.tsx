import { PhaseFrame } from "../../common/frame_phase";

export function Chapter01Phase02() {
  return (
    <PhaseFrame number={2}>
      <div
        id="scroller_phase2"
        class="overflow-y-scroll w-full h-full flex flex-col gap-(--space-lg)" // bg-green-100"
      >
        <div
          id="container_intro"
          class="w-full min-h-full flex flex-col gap-(--space-lg)"
        >
          <div class="w-[80%] h-full m-[auto] flex flex-col justify-center items-start">
            <h2>Sensitive Genes</h2>
            <p>
              
            </p>
          </div>
        </div>
      </div>
    </PhaseFrame>
  );
}
