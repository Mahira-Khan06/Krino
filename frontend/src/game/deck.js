const lawCards = [
  // CONSTITUTION
  {
    actName: "Constitution of India",
    category: "constitution",
    sectionOrArticle: "Article 14",
    brief:
      "Guarantees equality before law and equal protection of laws to every person.",
    keywords: ["equality", "rule of law", "equal protection"],
  },
  {
    actName: "Constitution of India",
    category: "constitution",
    sectionOrArticle: "Article 19",
    brief:
      "Provides six fundamental freedoms including speech, movement, profession and association, subject to reasonable restrictions.",
    keywords: ["freedom", "speech", "movement"],
  },
  {
    actName: "Constitution of India",
    category: "constitution",
    sectionOrArticle: "Article 20",
    brief:
      "Protects against ex-post facto laws, double jeopardy and self-incrimination.",
    keywords: ["double jeopardy", "self incrimination", "criminal law"],
  },
  {
    actName: "Constitution of India",
    category: "constitution",
    sectionOrArticle: "Article 21",
    brief:
      "Protects life and personal liberty except according to procedure established by law.",
    keywords: ["life", "personal liberty", "fundamental right"],
  },
  {
    actName: "Constitution of India",
    category: "constitution",
    sectionOrArticle: "Article 32",
    brief:
      "Empowers citizens to directly approach the Supreme Court for enforcement of Fundamental Rights.",
    keywords: ["constitutional remedies", "supreme court", "rights"],
  },

  // IPC
  {
    actName: "Indian Penal Code",
    category: "ipc",
    sectionOrArticle: "Section 34",
    brief:
      "Acts done by several persons in furtherance of a common intention make each person equally liable.",
    keywords: ["common intention", "joint liability"],
  },
  {
    actName: "Indian Penal Code",
    category: "ipc",
    sectionOrArticle: "Section 107",
    brief:
      "Defines abetment through instigation, conspiracy or intentional aid.",
    keywords: ["abetment", "instigation", "conspiracy"],
  },
  {
    actName: "Indian Penal Code",
    category: "ipc",
    sectionOrArticle: "Section 120B",
    brief:
      "Punishes criminal conspiracy between two or more persons to commit an illegal act.",
    keywords: ["criminal conspiracy", "agreement"],
  },
  {
    actName: "Indian Penal Code",
    category: "ipc",
    sectionOrArticle: "Section 299",
    brief:
      "Defines culpable homicide as causing death with intention or knowledge.",
    keywords: ["culpable homicide", "death"],
  },
  {
    actName: "Indian Penal Code",
    category: "ipc",
    sectionOrArticle: "Section 300",
    brief:
      "Explains when culpable homicide amounts to murder along with exceptions.",
    keywords: ["murder", "exceptions"],
  },
  {
    actName: "Indian Penal Code",
    category: "ipc",
    sectionOrArticle: "Section 302",
    brief:
      "Punishment for murder: death or imprisonment for life and fine.",
    keywords: ["murder", "punishment"],
  },
  {
    actName: "Indian Penal Code",
    category: "ipc",
    sectionOrArticle: "Section 304A",
    brief:
      "Causing death by negligence without intention or knowledge.",
    keywords: ["negligence", "death"],
  },
  {
    actName: "Indian Penal Code",
    category: "ipc",
    sectionOrArticle: "Section 375",
    brief:
      "Defines rape and specifies circumstances where consent is absent or legally invalid.",
    keywords: ["rape", "consent"],
  },
  {
    actName: "Indian Penal Code",
    category: "ipc",
    sectionOrArticle: "Section 378",
    brief:
      "Defines theft as dishonest removal of movable property without consent.",
    keywords: ["theft", "dishonest intention"],
  },
  {
    actName: "Indian Penal Code",
    category: "ipc",
    sectionOrArticle: "Section 390",
    brief:
      "Defines robbery as theft or extortion accompanied by violence or fear.",
    keywords: ["robbery", "violence"],
  },
  {
    actName: "Indian Penal Code",
    category: "ipc",
    sectionOrArticle: "Section 415",
    brief:
      "Defines cheating by deceiving a person to deliver property or act to their detriment.",
    keywords: ["cheating", "deception"],
  },
  {
    actName: "Indian Penal Code",
    category: "ipc",
    sectionOrArticle: "Section 499",
    brief:
      "Defines defamation through spoken, written or visible representations harming reputation.",
    keywords: ["defamation", "reputation"],
  },

  // CRPC

  {
    actName: "Code of Criminal Procedure",
    category: "crpc",
    sectionOrArticle: "Section 41",
    brief:
      "Specifies circumstances under which police may arrest without warrant.",
    keywords: ["arrest", "police powers"],
  },
  {
    actName: "Code of Criminal Procedure",
    category: "crpc",
    sectionOrArticle: "Section 154",
    brief:
      "Provides for registration of First Information Report (FIR) in cognizable offences.",
    keywords: ["FIR", "cognizable offence"],
  },
  {
    actName: "Code of Criminal Procedure",
    category: "crpc",
    sectionOrArticle: "Section 161",
    brief:
      "Police may examine witnesses during investigation.",
    keywords: ["investigation", "witness"],
  },
  {
    actName: "Code of Criminal Procedure",
    category: "crpc",
    sectionOrArticle: "Section 167",
    brief:
      "Deals with police custody and judicial custody when investigation cannot be completed within 24 hours.",
    keywords: ["custody", "remand"],
  },
  {
    actName: "Code of Criminal Procedure",
    category: "crpc",
    sectionOrArticle: "Section 173",
    brief:
      "Police submit the final report (charge-sheet) after investigation.",
    keywords: ["charge sheet", "final report"],
  },
  {
    actName: "Code of Criminal Procedure",
    category: "crpc",
    sectionOrArticle: "Section 438",
    brief:
      "Provides for anticipatory bail in appropriate cases.",
    keywords: ["anticipatory bail", "bail"],
  },


  // CPC
  {
    actName: "Code of Civil Procedure",
    category: "cpc",
    sectionOrArticle: "Section 9",
    brief:
      "Civil courts have jurisdiction over all civil matters unless expressly barred.",
    keywords: ["civil jurisdiction"],
  },
  {
    actName: "Code of Civil Procedure",
    category: "cpc",
    sectionOrArticle: "Order VII Rule 11",
    brief:
      "Allows rejection of a plaint where legal requirements are not satisfied.",
    keywords: ["plaint", "rejection"],
  },
  {
    actName: "Code of Civil Procedure",
    category: "cpc",
    sectionOrArticle: "Order XXXIX",
    brief:
      "Provides for temporary injunctions and interim relief.",
    keywords: ["injunction", "interim order"],
  },
  {
    actName: "Code of Civil Procedure",
    category: "cpc",
    sectionOrArticle: "Section 96",
    brief:
      "Provides for first appeals from original decrees.",
    keywords: ["appeal", "decree"],
  },

  // EVIDENCE ACT
  {
    actName: "Indian Evidence Act",
    category: "evidence",
    sectionOrArticle: "Section 3",
    brief:
      "Defines evidence, proved, disproved and not proved.",
    keywords: ["evidence", "proof"],
  },
  {
    actName: "Indian Evidence Act",
    category: "evidence",
    sectionOrArticle: "Section 24",
    brief:
      "Confessions caused by inducement, threat or promise are irrelevant.",
    keywords: ["confession", "threat"],
  },
  {
    actName: "Indian Evidence Act",
    category: "evidence",
    sectionOrArticle: "Section 45",
    brief:
      "Expert opinions are relevant on matters requiring specialized knowledge.",
    keywords: ["expert witness", "expert opinion"],
  },
  {
    actName: "Indian Evidence Act",
    category: "evidence",
    sectionOrArticle: "Section 65B",
    brief:
      "Specifies admissibility of electronic records as evidence.",
    keywords: ["electronic evidence", "digital evidence"],
  },

  // SPECIAL ACTS
  {
    actName: "Protection of Children from Sexual Offences Act",
    category: "special",
    sectionOrArticle: "POCSO Act",
    brief:
      "Provides comprehensive protection to children from sexual offences with child-friendly procedures.",
    keywords: ["child protection", "POCSO"],
  },
  {
    actName: "Narcotic Drugs and Psychotropic Substances Act",
    category: "special",
    sectionOrArticle: "NDPS Act",
    brief:
      "Regulates and punishes offences involving narcotic drugs and psychotropic substances.",
    keywords: ["drugs", "NDPS"],
  },
  {
    actName: "Protection of Women from Domestic Violence Act",
    category: "special",
    sectionOrArticle: "Domestic Violence Act",
    brief:
      "Protects women against physical, emotional, verbal, sexual and economic abuse.",
    keywords: ["domestic violence", "women"],
  },
  {
    actName: "Information Technology Act",
    category: "special",
    sectionOrArticle: "IT Act",
    brief:
      "Governs cyber offences, electronic records and digital signatures in India.",
    keywords: ["cyber crime", "electronic records"],
  },
];

export default lawCards;