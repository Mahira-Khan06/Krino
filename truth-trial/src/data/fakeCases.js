const fakeCases = {
  criminal: [
    {
      id: "crim-101",
      title: "State v. Jordan",
      difficulty: "easy",
      facts: "Defendant allegedly stole a phone from a cafe. CCTV footage partially obscured.",
      evidence: [
        "Witness statement from barista",
        "Partial CCTV video",
        "Fingerprint report"
      ],
      witnesses: [
        {
          name: "Barista",
          statement: "I think I saw Jordan pick up the phone, but I'm not fully sure."
        }
      ],
      issues: [
        "Whether mens rea (intent) is established",
        "Whether evidence meets burden of proof"
      ]
    }
  ],

  contracts: [
    {
      id: "cont-201",
      title: "Acme Corp v. Riverdale Imports",
      difficulty: "medium",
      facts: "Dispute over late delivery of 300 units, potential breach.",
      evidence: [
        "Purchase order",
        "Email correspondence",
        "Delivery timestamps"
      ],
      witnesses: [
        {
          name: "Logistics Manager",
          statement: "We delivered on time according to our system logs."
        }
      ],
      issues: ["Was there a valid contract?", "Was the breach material?"]
    }
  ],

  torts: [],
  cyberlaw: [],
  corporate: [],
  ip: []
};

export default fakeCases;
