import { ChapterFrame } from "../components/frame_chapter";
import { VisCard } from "../components/contents_viscard";
import { VisContSkin } from "./p1/ch1_p1_viscards/viscont_02_skin";
import { VisContEyes } from "./p1/ch1_p1_viscards/viscont_03_eyes";
import { VisContFace } from "./p1/ch1_p1_viscards/viscont_01_face";
import { VisContHeight } from "./p1/ch1_p1_viscards/viscont_04_height";
import { VisContWeight } from "./p1/ch1_p1_viscards/viscont_05_weight";
import { VisContVoice } from "./p1/ch1_p1_viscards/viscont_06_voice";
import { Concl } from "./p1/ch1_p1_concl";
import { Intro } from "./p1/ch1_p1_intro";
import { Chapter01Phase02 } from "./p2/ch1_p2_watson";

export function Chapter01() {
  return (
    <ChapterFrame
      number={1}
      title="What physical traits can genomic data predict?"
      subtitle="Attribute Inference"
    >
      {/* PHASE 01 */}
      <Intro></Intro>

      <span class="w-full flex flex-col gap-(--space-xl)">
        <VisCard title={"Face"}>
          <VisContFace></VisContFace>
        </VisCard>
        <VisCard title={"Skin color"}>
          <VisContSkin></VisContSkin>
        </VisCard>
        <VisCard title={"Eye color"}>
          <VisContEyes></VisContEyes>
        </VisCard>
        <VisCard title={"Height"}>
          <VisContHeight></VisContHeight>
        </VisCard>
        <VisCard title={"Weight"}>
          <VisContWeight></VisContWeight>
        </VisCard>
        <VisCard title={"Voice"}>
          <VisContVoice></VisContVoice>
        </VisCard>
      </span>

      <Concl></Concl>

      {/* PHASE 02 */}
      <Chapter01Phase02></Chapter01Phase02>
    </ChapterFrame>
  );
}
