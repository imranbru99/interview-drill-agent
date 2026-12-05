import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Accessibility",
  description: "Drill Card uses labeled fields, a skip link, a theme toggle, and green type on a black or pale field.",
};

export default function AccessibilityPage() {
  return (
    <article className="prose">
      <p className="kicker">Accessibility</p>
      <h1>A field you can read in two themes</h1>
      <p>
        The dark theme is a black field with green type. The light theme is a pale field with deep green and near-black type.
        The sample card stays black with green type in both themes so the product mark does not disappear. Use the Dark or
        Light button in the header. The choice is saved in this browser.
      </p>
      <p>
        A skip link moves to the main content. Forms have visible labels. Buttons and links show a green focus ring. Tables
        scroll sideways on a narrow screen instead of squeezing columns into unreadability. The filing line is text, not color
        alone: it says Missing: and then the words.
      </p>
      <p>
        If a view blocks you, write to me@imrandev.bd and name the page. There is no upload and no timed test on this desk.
      </p>
    </article>
  );
}
