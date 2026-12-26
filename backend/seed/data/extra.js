export const extra = [
  {
    title: "The Monsoon Encore",
    level: "Medium",
    domain: "contracts",
    face: 6,
    name: "Harjit • Dispatcher",
    call: "The festival lost its sound system. My depot sent the gear before six, but they want their deposit back.",
    clues: [
      ["Dispatch slip", "17:35", "The sound system left the depot at 17:35."],
      ["Stage receipt", "18:10", "The crew received the system at 18:10."],
      [
        "Signed rider",
        "Clause 8",
        "The deposit must be refunded if the stage has not received the gear by 18:00, even in rain.",
      ],
    ],
    statement:
      "We sent it before six. That satisfies the deadline in the contract.",
    press: "It was on the road. Does it matter when the crew signed?",
    challenge: 2,
    reaction: "I was looking at the dispatch deadline on our own schedule.",
    issue: [
      "Did the rain delay the crowd?",
      "Which event triggers the refund?",
    ],
    rule: [
      "Apply the receipt deadline in the signed rider.",
      "Use the depot’s internal target.",
    ],
    conclusion: [
      "Return the deposit under clause 8.",
      "Keep the deposit because the truck left on time.",
    ],
    key: [1, 0, 0],
    why: [
      "The dispute concerns the refund trigger.",
      "Clause 8 measures receipt at the stage.",
      "The stage received the gear ten minutes late. The signed rider requires a refund despite the rain.",
    ],
  },
  {
    title: "Paper Moons",
    level: "Hard",
    domain: "ip",
    face: 7,
    name: "Pia • Illustrator",
    call: "Our festival posters both show a bird flying across a moon. My rival saw my work at the market. Who drew it first?",
    clues: [
      [
        "Gallery log",
        "12 SEP",
        "Pia first displayed her poster on 12 September. The rival visited that day.",
      ],
      [
        "Draft archive",
        "09 SEP",
        "The rival’s dated working files already show the moon and folded bird on 9 September.",
      ],
      [
        "Print overlay",
        "16 SEP",
        "The finished posters share a subject. The wing cuts, shading and skyline differ.",
      ],
    ],
    statement:
      "The rival first drew the moon and bird after seeing my poster on 12 September.",
    press:
      "I know the finished version appeared later. I did not see the drafts.",
    challenge: 1,
    reaction:
      "That sketch predates the gallery. We should compare what was added later.",
    issue: [
      "Did the shared motif appear before access?",
      "Which print sold more?",
    ],
    rule: [
      "A similar theme always settles copying.",
      "Compare dated drafts with the first known opportunity to copy.",
    ],
    conclusion: [
      "The draft answers every question about later edits.",
      "The early draft undermines this claim. Examine later changes separately.",
    ],
    key: [0, 1, 1],
    why: [
      "The claim concerns when the idea first appeared.",
      "A publication date may be later than creation.",
      "An earlier draft challenges the proposed sequence. Verify its date and compare any later additions before going further.",
    ],
  },
];
export const briefs = extra.map((c) => ({
  title: c.title,
  domain: c.domain,
  difficulty: c.level.toLowerCase(),
  description: c.call,
  facts: c.clues.map((v) => v[2]).join(" ") + " Witness claim — " + c.statement,
  evidence: c.clues.map(([type, summary, content]) => ({
    type,
    summary,
    content,
  })),
  witnesses: [
    {
      name: c.name.split(" • ")[0],
      role: c.name.split(" • ")[1],
      statement: c.statement,
    },
  ],
  judgeEvaluation: {
    keyPoints: c.why,
    modelAnswer: c.why.join(" "),
    redFlags: [c.conclusion[1 - c.key[2]]],
  },
}));
