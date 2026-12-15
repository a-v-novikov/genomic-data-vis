import { render } from "preact";
import "./tailwind.css";
import { Main } from "./main";
import { useState, type StateUpdater } from "preact/hooks";
import { Chapter01 } from "./chapter_01/chapter_01";
import { Chapter02 } from "./chapter_02/chapter_02";
import { Chapter03 } from "./chapter_03/chapter_03";
import { Chapter04 } from "./chapter_04/chapter_04";


export default function App() {
  return (
    <div class="h-full w-full bg-zinc-100">
      <Main>
        <Chapter01></Chapter01>
        <Chapter02></Chapter02>
        <Chapter03></Chapter03>
        <Chapter04></Chapter04>
      </Main>
    </div>
  );
}

render(<App />, document.getElementById("app")!);
