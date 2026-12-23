import { VisCard } from "../../components/contents_viscard";
import { Cite } from "../../components/hovertext_cite";

export function Chapter02Phase01() {
  return (
    <>
    <VisCard canToggle={false} title="Metadata">
      <div class="w-full h-full flex flex-col justify-center items-center">
        <div class="w-full flex">
          <div class="min-w-[10px]  grow-1 flex flex-col gap-(--space-md) items-center">
            Hello
          </div>
        </div>
        <Cite>Sweeney et al.</Cite>
      </div>
    </VisCard>

    <VisCard canToggle={false} title="Voter registry">
      <div class="w-full h-full flex flex-col justify-center items-center">
        <div class="w-full flex">
          <div class="min-w-[10px]  grow-1 flex flex-col gap-(--space-md) items-center">
            Hello
          </div>
        </div>
        <Cite>Sweeney et al.</Cite>
      </div>
    </VisCard>

    <VisCard canToggle={false} title="Public records">
      <div class="w-full h-full flex flex-col justify-center items-center">
        <div class="w-full flex">
          <div class="min-w-[10px]  grow-1 flex flex-col gap-(--space-md) items-center">
            Hello
          </div>
        </div>
        <Cite>Sweeney et al.</Cite>
      </div>
    </VisCard>
    </>
  );
}
