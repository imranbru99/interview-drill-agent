export default function NotFound() {
  return (
    <main id="main" className="wrap page">
      <p className="kicker">Drill Card</p>
      <h1>That card is not on the desk</h1>
      <p>The address does not match a page on this desk. Cards, pastes, and filed lines are unchanged.</p>
      <p className="link-row">
        <a className="btn" href="/">
          Back to the desk
        </a>
        <a className="btn btn-ghost" href="/contact">
          Contact
        </a>
      </p>
    </main>
  );
}
