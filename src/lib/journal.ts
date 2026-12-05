export const JOURNAL = [
  {
    slug: "whole-words-not-a-compiler",
    title: "Whole words, not a compiler",
    excerpt: "Drill Card stores a paste and files the required words that never appear as whole tokens. The text is not run.",
    authorName: "Nadia Cole",
    publishedAt: new Date("2026-02-03T15:00:00.000Z"),
    content: `A drill card has two parts that matter: a prompt, and a short list of required whole words. The learner pastes an answer in ordinary text. DRILL then files every required word that is missing.

The seeded card asks: Write a function that adds two whole numbers. The required words are function and return. Lena Ortiz pasted a short answer that includes function and leaves return out. The filed line is Missing: return.

That line is a word list. It is not a compile result, a test run, or a verdict on whether the addition is correct. Drill Card never executes the paste, never shells out, and never treats the text as a program. Punctuation splits tokens. Letter case is ignored. A longer word does not count: returning does not satisfy return, and functionality does not satisfy function.

Coaches use the filing to see which words a learner still needs to place in the answer. The paste stays on the desk as text the learner can edit. The next DRILL job files the new text the same way.`,
  },
  {
    slug: "how-a-coach-picks-words",
    title: "How a coach picks required words",
    excerpt: "Required words are visible before the paste. They are the contract for the card, not a hidden key.",
    authorName: "Owen Briggs",
    publishedAt: new Date("2026-02-17T15:00:00.000Z"),
    content: `I write cards on the Green Desk for interview practice. Each card names a lane, such as Functions, Maps, or Lines, then states a prompt in plain language. Under the prompt I list one to eight whole words the answer should contain.

The list is on the card before anyone pastes. A learner can see that a map card wants key and value, or that a queue card wants front and back. There is no concealed answer string to guess. If the paste already uses every required word as its own token, DRILL files Missing: none.

I keep the lists short on purpose. A long list turns the exercise into a checklist of synonyms. Two or three precise words tell me whether the learner actually used the terms we agreed to practice. Extra words in the paste are fine. Only the required list is filed.

Staff can add cards. Staff cannot edit roles or delete users. Those actions stay on the admin account, and the server actions refuse them for staff even if a form is altered.`,
  },
  {
    slug: "reading-missing-return",
    title: "Reading the line Missing: return",
    excerpt: "The filing names missing words in the order they were required. Missing: none means each required word appeared.",
    authorName: "Nadia Cole",
    publishedAt: new Date("2026-03-02T15:00:00.000Z"),
    content: `When a DRILL job finishes, each paste gets one line. The line starts with Missing: and then lists the required words that were absent, in the same order they appear on the card. Missing: return means the word return was required and did not appear as a whole token. Missing: front, back means both of those words were absent. Missing: none means the paste contained every required word.

Letter case does not change the result. Return and return are the same token. A comma, a parenthesis, or a line break is a separator, so return; still counts as return. The word must stand alone. toReturn is one token, toreturn, and it does not satisfy return.

The line is not a score of program correctness. An answer can file Missing: none and still be a weak explanation, because the desk does not judge meaning beyond the word list. An answer can file Missing: return and still describe addition clearly. The filing only answers one question: which required whole words are not in the paste?

Jobs run from the admin button or from npm run jobs. If drillEnabled is off, the job completes and leaves stored lines as they were filed.`,
  },
  {
    slug: "roles-on-the-green-desk",
    title: "Roles on the Green Desk",
    excerpt: "Admin, staff, and learner each have a fixed boundary. CSV export follows the same boundary.",
    authorName: "Nadia Cole",
    publishedAt: new Date("2026-03-24T15:00:00.000Z"),
    content: `Drill Card has three roles. A learner pastes on open cards, reads those pastes, and reads the filings that belong to them. A staff coach writes cards, reads the room, queues DRILL, and downloads the desk CSV. An admin does that work and also edits roles, removes accounts, and turns the drillEnabled flag on or off.

The boundary is in the server actions, not only in the menus. A staff session that posts a role change is sent to the forbidden page. A staff session that posts a user delete is sent there too. The account is not removed and the role is not changed.

Notices stay inside the desk. Drill Card does not send email. There is no checkout, no file upload, and no live model writing cards or pastes. Prices on the public page are listed for planning. Payment happens off this desk, if it happens at all.

The journal, the sample card, and the dark and light field are public. The paste itself stays with the signed-in learner unless a coach with permission opens the room export.`,
  },
];
