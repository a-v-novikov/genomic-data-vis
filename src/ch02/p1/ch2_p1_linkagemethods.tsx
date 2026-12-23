import { VisCard } from "../../components/contents_viscard";
import { Cite } from "../../components/hovertext_cite";
import { groups } from "../ch2_groups/ch2_groups";

export function Chapter02Phase01() {
  const grpText = [
    "... created and named the file yourself",
    "... voted in the last election",
    "... own your house or other property"
  ]

  return (
    <>
      <VisCard canToggle={false} title="Let's say you...">
        <div class="h-[350px] w-full flex justify-evenly items-center p-(--space-2x) gap-(--space-2x)">
          {groups.map((grp, i) => {
            return (
              <div class="w-full aspect-square grow-1 shrink-1">
                <button class="h-full w-full flex flex-col items-center justify-around">
                  <span class="w-[70%]">
                  <img src={grp.iconSrc} class="w-full">
                  </img>
                  </span>
                  <p>
                    {grpText[i]}
                  </p>
                </button>
              </div>
            );
          })}
        </div>

        {/* <div class="w-full h-full flex flex-col justify-center items-center">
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
      </div> */}
      </VisCard>
    </>
  );
}
