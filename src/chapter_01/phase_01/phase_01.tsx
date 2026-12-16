import { PhaseFrame } from "../../components/frame_phase";
import { Concl } from "./concl/concl";
import { Intro } from "./intro/intro";
import { VisCard } from "./viscards/viscard";
import { VisContSkin } from "./viscards/viscont_02_skin";
import { VisContEyes } from "./viscards/viscont_03_eyes";

export function Chapter01Phase01() {
  return (
    <PhaseFrame number={1}>
      <div
        id="scroller_phase1"
        class="overflow-y-scroll w-full h-full flex flex-col gap-(--space-lg)" // bg-green-100"
      >
        <Intro></Intro>

        <span class="w-full flex flex-col gap-(--space-xl)">
          {/* <VisCard title={"face"}>
                    <VisContFace></VisContFace>
                    </VisCard> */}
          <VisCard title={"Skin color"}>
            <VisContSkin></VisContSkin>
          </VisCard>
          <VisCard title={"Eye color"}>
            <VisContEyes></VisContEyes>
          </VisCard>
          {/* <VisCard title={"Height"}>
                    <VisContHeight></VisContHeight>
                    
                    </VisCard>
                    <VisCard title={"Weight"}>
                    <VisContWeight></VisContWeight>
                    
                    </VisCard>
                    <VisCard title={"Voice"}>
                    <VisContVoice></VisContVoice>
                    
                    </VisCard> */}
        </span>

        <Concl></Concl>
      </div>
    </PhaseFrame>
  );
}
