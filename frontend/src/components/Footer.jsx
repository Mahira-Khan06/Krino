import React, { useRef, useState } from "react";
import author from "../assets/author.png";
const titles = [
  "Contact Us",
  "About Developer",
  "Upcoming Updates",
  "Copyright",
  "Data use",
];
export default function Footer() {
  const [item, set] = useState(0),
    ref = useRef();
  return (
    <footer className="credits">
      {titles.map((t, i) => (
        <button
          key={t}
          onClick={() => {
            set(i);
            ref.current.showModal();
          }}
        >
          {t}
        </button>
      ))}
      <dialog ref={ref} aria-label={titles[item]}>
        <h2>{titles[item]}</h2>
        {item === 0 && (
          <p>
            Suggest a fictional case or learning topic at{" "}
            <a href="mailto:mahirakhan24538@gmail.com">
              mahirakhan24538@gmail.com
            </a>
            . Please omit private case details.
          </p>
        )}
        {item === 1 && (
          <>
            <img src={author} alt="Mahira Khan" />
            <p>
              Krino was designed and developed by <strong>Mahira Khan</strong>.
            </p>
            <p>
              Krino combines legal reasoning, artificial intelligence and
              interactive storytelling to help learners build evidence-based
              arguments.
            </p>
            <p>
              <a
                href="https://www.linkedin.com/in/mahira-khan-678646286/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>{" "}
              ·{" "}
              <a
                href="https://instagram.com/walker_71619"
                target="_blank"
                rel="noreferrer"
              >
                Instagram
              </a>{" "}
              ·{" "}
              <a
                href="https://github.com/Walker71619"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </p>
          </>
        )}
        {item === 2 && (
          <p>
            Planned work includes more trials across the six domains, case
            bookmarks and more judgments.
          </p>
        )}
        {item === 4 && (
          <>
            <p>
              Use fictional case material. Guest checkpoints stay in this
              browser. Account details, signed-in progress, recent case chat and
              graded answers are stored on the server. Drafts can remain in this
              tab. Sign out before sharing a device.
            </p>
            <p>
              Account emails use Resend. AI prompts, submissions and case
              context are sent to OpenAI when you use those features. Check
              generated feedback against the record.
            </p>
            <p>
              Instructors see display names and work submitted to their
              assignments. Profile deletion removes active records and classes
              you own. Hosting logs and backups can have separate retention
              periods.
            </p>
          </>
        )}
        {item === 3 && (
          <p>
            © 2026 Krino • Mahira Khan. All rights reserved. Pixelify Sans is
            licensed under the SIL Open Font License.
          </p>
        )}
        <button onClick={() => ref.current.close()}>Close ×</button>
      </dialog>
    </footer>
  );
}
