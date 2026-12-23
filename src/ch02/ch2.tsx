import { ChapterFrame } from "../components/frame_chapter";
import { Chapter02Phase01 } from "./p1/ch2_p1_linkagemethods";
import { Chapter02Phase02 } from "./p2/ch2_p2_breadcrumb";

export function Chapter02() {
  return (
    <ChapterFrame
      number={2}
      title="What can be used to tie you to your genomic data?"
      subtitle="Identification"
    >
      <Chapter02Phase01></Chapter02Phase01>
       <div class="w-full">
          <p>
            Sweeney et al. demonstrated how many of {579} participants were able to be identified by each of the three metrics. 
          </p>
        </div>
      <Chapter02Phase02></Chapter02Phase02>
    </ChapterFrame>
  );
}
