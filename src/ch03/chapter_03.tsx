import { ChapterFrame } from "../components/frame_chapter";
import { Chapter03Phase01 } from "./phase_01";

export function Chapter03() {
  return (
    <ChapterFrame
      number={3}
      title="Can your DNA reveal if you're in a study?"
      subtitle="Membership"
    >
      <Chapter03Phase01></Chapter03Phase01>
    </ChapterFrame>
  );
}
