import React, { useState } from "react";
const cases = [
  [
    "R.G. Anand v. Delux Films",
    "1978",
    "Copyright • idea and expression",
    "Compare the treatment of a shared theme. Which details of the expression are similar?",
    "https://api.sci.gov.in/jonew/judis/5032.pdf",
  ],
  [
    "Murlidhar Chiranjilal v. Harishchandra Dwarkadas",
    "1961",
    "Contracts • damages and mitigation",
    "What market evidence helps estimate loss following a breach?",
    "https://api.sci.gov.in/judgment/judis/4265.pdf",
  ],
  [
    "K.S. Puttaswamy v. Union of India",
    "2017",
    "Constitution • privacy and data",
    "How does the judgment connect privacy, dignity and personal liberty?",
    "https://www.api.sci.gov.in/supremecourt/2012/35071/35071_2012_Judgement_24-Aug-2017.pdf",
  ],
];
export default function Precedents() {
  const [q, set] = useState("");
  const result = cases.filter((row) =>
    row.slice(0, 4).join(" ").toLowerCase().includes(q.trim().toLowerCase()),
  );
  return (
    <main className="course">
      <small>SUPREME COURT OF INDIA</small>
      <h1>Precedent finder</h1>
      <p>
        Three selected judgments for study. Check later decisions before relying
        on a case.
      </p>
      <label>
        Search by name, year or topic{" "}
        <input
          type="search"
          value={q}
          onChange={(e) => set(e.target.value)}
          placeholder="Try copyright"
        />
      </label>
      {!result.length && (
        <p>
          No match in this reading list.{" "}
          <button onClick={() => set("")}>Show all</button>
        </p>
      )}
      {result.map(([title, year, topic, prompt, url]) => (
        <section key={title} className="folio">
          <small>
            {year} • {topic}
          </small>
          <h2>{title}</h2>
          <p>{prompt}</p>
          <a href={url} target="_blank" rel="noreferrer">
            Open court judgment (PDF) ↗
          </a>
        </section>
      ))}
    </main>
  );
}
