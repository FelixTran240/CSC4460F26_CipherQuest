import Link from "next/link";

export default function PrivacyPage() {
  return (
    <main className="inner-page">
      <header className="inner-header">
        <Link className="brand" href="/">
          <span className="brand-mark">CQ</span>
          <span>CipherQuest</span>
        </Link>
        <Link className="text-link" href="/">
          Back home <span aria-hidden="true">&#8592;</span>
        </Link>
      </header>
      <div className="inner-content narrow privacy-content">
        <p className="section-kicker">Student privacy</p>
        <h1>
          Your data.
          <br />
          <em>Used with care.</em>
        </h1>
        <p className="inner-lede">
          This is a plain-language summary for the CipherQuest project prototype,
          not a legal privacy notice or a promise about a school or hosting
          provider’s practices.
        </p>

        <section aria-labelledby="privacy-data-title">
          <h2 id="privacy-data-title">What the app stores</h2>
          <p>
            If you create an account, CipherQuest stores your display name, email
            address, grade level, and a password hash (not your password). It
            also stores lesson-page completion, quiz answers and scores, and
            multiple-choice challenge attempts so your progress can be shown
            later.
          </p>
          <p>
            Guest lesson progress is kept in this browser tab’s session storage.
            It is not attached to an account and normally disappears when the
            tab session ends. Incorrect flag submissions are not stored.
          </p>
        </section>

        <section aria-labelledby="privacy-use-title">
          <h2 id="privacy-use-title">Why it is used</h2>
          <p>
            Account information is used to sign in, show your profile, save
            learning progress, and recommend a next lesson or a topic to review.
            The registration form does not ask for a birth date, school name,
            home address, or phone number.
          </p>
        </section>

        <section aria-labelledby="privacy-retention-title">
          <h2 id="privacy-retention-title">How long it is kept</h2>
          <p>
            Account and learning records remain until you delete your account.
            Deletion removes the account, sessions, saved lesson progress,
            quiz attempts, challenge attempts, and completion records from the
            active database. Database backups may retain copies under the
            hosting provider’s backup-retention schedule.
          </p>
          <p>
            Flag rate limiting stores short-lived keyed hashes and counters,
            not raw IP addresses or submitted flag text. Expired counters are
            cleaned up during later flag submissions; account-specific counters
            are removed when the account is deleted.
          </p>
        </section>

        <section aria-labelledby="privacy-control-title">
          <h2 id="privacy-control-title">Your controls</h2>
          <p>
            You can sign out or permanently delete your account from My Progress.
            Deletion requires your password and cannot be undone.
          </p>
          <Link className="button button-dark" href="/progress">
            Go to My Progress <span aria-hidden="true">&#8594;</span>
          </Link>
        </section>
      </div>
    </main>
  );
}
