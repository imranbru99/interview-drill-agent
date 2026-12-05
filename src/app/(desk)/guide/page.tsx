export const metadata = { title: "Guide" };

export default function GuidePage() {
  return (
    <article className="prose">
      <p className="kicker">Guide</p>
      <h1>How a learner uses the desk</h1>
      <p>Open Cards and choose a lane. Read the prompt and the required words before you paste. The words are the whole contract.</p>
      <p>
        Paste an answer in your own words. You can include the small seeded sketch, a sentence, or both. Save it. The desk stores
        the text and queues DRILL. It does not compile or run what you pasted.
      </p>
      <p>
        When a coach runs due jobs, or when someone on the machine runs npm run jobs, the filing appears under Filed. Missing:
        return means that word was required and absent. Missing: none means every required word was present.
      </p>
      <p>
        Edit the paste if you want another pass. The previous line stays until the next job writes a new one. If drillEnabled is
        off, the job leaves the old line in place.
      </p>
      <p>Notices, your name, and the password live under Notices, Profile, and Settings. Theme sits in the header.</p>
    </article>
  );
}
