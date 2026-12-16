import { ChapterFrame } from "../components/frame_chapter";
import { PhaseFrame } from "../components/frame_phase";

export function Chapter02() {
  return (
    <ChapterFrame
      number={2}
      title="What can be used to tie you to your genomic data?"
      subtitle="Identification"
    >
      <PhaseFrame>
        <div>Chapter 2 (Marisol)</div>
      </PhaseFrame>
    </ChapterFrame>
  );
}
