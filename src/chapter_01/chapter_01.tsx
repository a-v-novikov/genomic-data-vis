import { ChapterFrame } from "../components/frame_chapter";
import { Chapter01Phase01 } from "./phase_01/phase_01";
import { Chapter01Phase02 } from "./phase_02/phase_02";

export function Chapter01() {
  return (
    <ChapterFrame
      number={1}
      title="What physical traits can genomic data predict?"
      subtitle="Attribute Inference"
    >
      <Chapter01Phase01></Chapter01Phase01>
      <Chapter01Phase02></Chapter01Phase02>
    </ChapterFrame>
  );
}

