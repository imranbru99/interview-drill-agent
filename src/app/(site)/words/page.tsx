import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Whole words",
  description: "Drill Card matches required words as whole tokens. Longer words and letter case do not change the filing.",
};

export default function WordsPage() {
  return (
    <article className="prose">
      <p className="kicker">Words</p>
      <h1>A required word must stand alone</h1>
      <p>
        DRILL splits a paste into tokens of letters and digits. It lowercases those tokens and compares them with the required
        list. Punctuation, line breaks, and extra spaces are separators. They are not part of the word.
      </p>
      <p>
        function in “function add(left, right)” counts. return in “Return the result” counts, because letter case is ignored.
        returning does not count as return. functionality does not count as function. toReturn is a single token and does not
        satisfy return.
      </p>
      <p>
        The order of the filing follows the order of the required list, not the order of the paste. If the card asks for front
        and back, and neither word appears, the line is Missing: front, back.
      </p>
      <p>
        This comparison is the whole product. Drill Card does not parse a grammar, does not type-check, and does not execute
        the paste. A paste that files Missing: none can still be a thin explanation. A paste that files Missing: return can
        still describe the idea clearly. The line answers only the word question.
      </p>
      <p>
        <a href="/filing">See how a job writes the line</a>
      </p>
    </article>
  );
}
