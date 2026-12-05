import type { Metadata } from "next";
import { publicBrand } from "@/lib/settings";

export const metadata: Metadata = {
  title: "Filing",
  description: "DRILL files missing required words when drillEnabled is on. A paused desk leaves stored lines as filed.",
};

export default async function FilingPage() {
  const brand = await publicBrand();
  return (
    <article className="prose">
      <p className="kicker">Filing</p>
      <h1>DRILL writes the words that are missing</h1>
      <p>
        Saving a paste stores the text and queues a DRILL job for that paste. An admin or a coach can also queue one job for
        every paste. The job runs from the admin button labeled Run due jobs, or from npm run jobs on the desk machine.
      </p>
      <p>
        When drillEnabled is on, the job reads each paste, compares whole words, and upserts one filing. The stored missing
        field is the comma-separated list, or an empty list when nothing is missing. The line the learner reads is Missing:
        followed by those words, or Missing: none.
      </p>
      <p>
        When drillEnabled is off, the job still completes. It returns the sentence “drillEnabled is off. Stored lines were left
        as filed.” Existing filings stay as they were. The flag is a setting on the admin desk, not a second product.
      </p>
      <p>
        On {brand.deskName} the flag is {brand.drillEnabled ? "on" : "off"} right now. Learners who opt in receive an in-app
        notice when a line is filed. The desk does not send that notice by email.
      </p>
      <p>
        <a href="/sample">The seeded line is Missing: return</a>
      </p>
    </article>
  );
}
