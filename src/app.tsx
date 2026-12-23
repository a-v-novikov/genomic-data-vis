import { render } from "preact";
import "./tailwind.css";
import { Main } from "./main";
import { useState, type StateUpdater } from "preact/hooks";
import { Chapter01 } from "./ch1/ch1";
import { Chapter02 } from "./ch02/ch2";
import { Chapter03 } from "./ch03/chapter_03";
import { Chapter04 } from "./ch04/chapter_04";
import { Chapter00 } from "./ch0/ch0";


export default function App() {
  return (
    <div class="h-full w-full bg-zinc-100">
      <Main>
        <Chapter00></Chapter00>
        <Chapter01></Chapter01>
        <Chapter02></Chapter02>
        <Chapter03></Chapter03>
        <Chapter04></Chapter04>
      </Main>
    </div>
  );
}

render(<App />, document.getElementById("app")!);
