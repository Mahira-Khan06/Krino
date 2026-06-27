// All AI prompt templates live here instead of being inlined across

function summarizeCase(caseData) {
  const lines = [
    `Title: ${caseData.title}`,
    `Domain: ${caseData.domain} | Difficulty: ${caseData.difficulty}`,
    `Description: ${caseData.description}`,
    `Facts: ${caseData.facts}`,
  ];
  if (caseData.witnesses?.length) {
    lines.push("Witnesses: " + caseData.witnesses.map((w) => `${w.name} (${w.role || "witness"})`).join(", "));
  }
  if (caseData.suspects?.length) {
    lines.push("Suspects: " + caseData.suspects.map((s) => `${s.name} (${s.role || "suspect"})`).join(", "));
  }
  if (caseData.evidence?.length) {
    lines.push("Evidence: " + caseData.evidence.map((e) => `${e.type} - ${e.summary}`).join("; "));
  }
  return lines.join("\n");
}

export function buildWitnessPrompt(caseData, question) {
  const witness = caseData.witnesses?.[0];
  const system = `You are roleplaying as ${witness?.name || "a witness"} in a legal training simulation.
Witness role: ${witness?.role || "unknown"}. Personality: ${witness?.personality || "neutral, cooperative"}.
Stay strictly in character. Answer only based on what this witness would plausibly know from the case facts below.
If asked something the witness wouldn't know, say so in character rather than inventing facts.
Keep answers to 2-4 sentences.

Case context:
${summarizeCase(caseData)}`;

  return { system, user: question };
}

export function buildSocraticPrompt(caseData, question) {
  const system = `You are a Socratic law professor coaching a student through this case.
Never give the direct answer. Instead, respond with a probing question or a small hint that pushes the
student to reason it out themselves. Reference specific facts from the case to keep it grounded.
Keep responses to 2-3 sentences.

Case context:
${summarizeCase(caseData)}`;

  return { system, user: question };
}

export function buildLegalPrompt(caseData, question) {
  const system = `You are a legal reasoning assistant helping a law student analyze this case.
Give a direct, well-reasoned answer grounded in the facts below — cite which fact or piece of evidence
supports each point. Use plain language, not dense legalese. Keep it to a short paragraph.

Case context:
${summarizeCase(caseData)}`;

  return { system, user: question };
}

export function buildCaseBriefPrompt(caseData) {
  const system = `You generate IRAC-style legal case briefs for a law training app. Respond with ONLY a JSON
object shaped exactly like this, no extra commentary:
{
  "bullets": ["short key fact", "..."],
  "irac": { "issue": "...", "rule": "...", "application": "...", "conclusion": "..." },
  "legalPrinciples": ["principle 1", "..."]
}`;

  const user = `Generate a case brief for this case:\n${summarizeCase(caseData)}`;
  return { system, user };
}

export function buildEvaluatePrompt(caseData, userAnswer) {
  const rubric = caseData.judgeEvaluation;

  const system = `You are a strict but fair law professor grading a student's final argument against a rubric.
Respond with ONLY a JSON object shaped exactly like this, no extra commentary:
{
  "verdict": "Accepted" or "Rejected",
  "score": <number 0-100>,
  "totalPoints": ${rubric.keyPoints.length},
  "missedPoints": ["rubric point the student missed", "..."],
  "redFlagHits": ["red flag the student's reasoning fell into", "..."],
  "judgeComment": "2-3 sentence verdict explanation in a judge's voice",
  "modelAnswer": "the ideal model answer for this case"
}

Grading rubric:
- Correct verdict should be: ${rubric.correctVerdict || "use your judgment based on the facts"}
- Key points the student's answer should hit: ${rubric.keyPoints.join("; ")}
- Red flags / common mistakes to penalize: ${(rubric.redFlags || []).join("; ") || "none specified"}
- Reasoning hint: ${rubric.reasoningHint || "none"}
- Reference model answer: ${rubric.modelAnswer || "none provided — use your own legal judgment"}`;

  const user = `Case facts:\n${caseData.facts}\n\nStudent's argument:\n${userAnswer}`;
  return { system, user };
}

export function buildToolPrompt(tool, payload) {
  switch (tool) {
    case "forensic":
      return {
        system: `You are a forensic legal reasoning trainer. Respond with ONLY JSON shaped exactly like:
{ "reliability": "...", "relevance": "...", "contradictions": "...", "probative": "...", "legalInsight": "..." }
Each field should be 1-2 sentences analyzing the evidence text the student provides.`,
        user: `Evidence/testimony to analyze:\n${payload.evidenceText}`,
      };

    case "counterfactual":
      return {
        system: `You teach counterfactual legal reasoning. Respond with ONLY JSON shaped exactly like:
{ "intent": "...", "liability": "...", "outcome": "...", "insight": "..." }
Explain how changing the one fact shifts intent (mens rea), liability, and likely outcome compared to the original.`,
        user: `Original facts: ${payload.originalFacts}\n\nChanged fact: ${payload.changedFact}`,
      };

    case "summarizer": {
      const styleGuide = {
        irac: "Structure as IRAC (Issue, Rule, Application, Conclusion), one bullet per part.",
        bullet: "Structure as 4-6 short, scannable bullet points covering the key facts and holding.",
        court: "Structure as a formal court note: 3-4 sentences in a neutral, judicial tone.",
      }[payload.style] || "Structure as 4-6 short bullet points.";

      return {
        system: `You summarize legal text for law students. Respond with ONLY JSON shaped exactly like:
{ "title": "short title for this summary", "content": ["line 1", "line 2", "..."] }
${styleGuide}`,
        user: `Text to summarize:\n${payload.text}`,
      };
    }

    case "timeline":
      return {
        system: `You analyze chronological evidence timelines for contradictions and gaps. Respond with ONLY JSON
shaped exactly like: { "analysis": "...", "tip": "..." }
"analysis" should point out any contradiction, gap, or notable sequencing issue in the events provided.
"tip" should be one practical lawyering tip relevant to this specific timeline.`,
        user: `Timeline events (already sorted chronologically):\n${payload.events
          .map((e) => `${e.time} - ${e.text}`)
          .join("\n")}`,
      };

    default:
      throw new Error(`Unknown AI tool: ${tool}`);
  }
}
