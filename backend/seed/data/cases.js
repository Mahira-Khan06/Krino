const cases = [
  {
    "title": "The Missing Diary",
    "domain": "criminal",
    "difficulty": "easy",
    "description": "A high-achieving student alleges that her personal diary containing sensitive personal accusations was stolen from a locked classroom shortly before a public school event.",
    "facts": "The diary disappeared between 3:15 PM and 4:00 PM on the day of the annual school debate. Only a limited number of people had authorized access to the classroom during this period.",
    "timeline": [
      {
        "time": "3:10 PM",
        "event": "Diary placed under teacher\u2019s desk."
      },
      {
        "time": "3:15 PM",
        "event": "Classroom locked after rehearsal."
      },
      {
        "time": "3:18 PM",
        "event": "Event coordinator unlocks room."
      },
      {
        "time": "3:32 PM",
        "event": "Blurred figure appears on CCTV."
      },
      {
        "time": "3:41 PM",
        "event": "Maintenance override logged."
      },
      {
        "time": "3:55 PM",
        "event": "Manual door opening recorded."
      },
      {
        "time": "4:05 PM",
        "event": "Diary reported missing."
      }
    ],
    "evidence": [
      {
        "type": "Hallway CCTV Footage",
        "summary": "Blurred individual seen near corridor.",
        "content": "Footage unclear; clothing matches multiple students."
      },
      {
        "type": "Electronic Door Access Log",
        "summary": "Three access events recorded.",
        "content": "Authorized entry, maintenance override, unexplained manual opening."
      },
      {
        "type": "Recovered Paper Fragment",
        "summary": "Torn diary page found in trash.",
        "content": "Mentions dispute involving debate leadership."
      }
    ],
    "paperwork": [
      {
        "type": "Incident Report",
        "issuedBy": "School Administration",
        "notes": "No suspect identified initially."
      },
      {
        "type": "Maintenance Log",
        "issuedBy": "Facilities Department",
        "notes": "Override lasted under two minutes."
      }
    ],
    "suspects": [
      {
        "name": "Alex Mercer",
        "role": "Debate Team Captain",
        "personality": "Defensive",
        "notes": "Had motive but claims alibi."
      },
      {
        "name": "Jamie Lin",
        "role": "Close Friend",
        "personality": "Nervous",
        "notes": "No confirmed alibi."
      },
      {
        "name": "Riley Kapoor",
        "role": "Event Coordinator",
        "personality": "Calm",
        "notes": "Authorized access logged."
      },
      {
        "name": "Morgan Hale",
        "role": "Maintenance Assistant",
        "personality": "Cooperative",
        "notes": "Override access recorded."
      }
    ],
    "witnesses": [
      {
        "name": "Taylor Brook",
        "role": "Student",
        "personality": "Observant",
        "statement": "Saw someone in a green blazer near hallway."
      }
    ],
    "twist": "Diary later found misplaced inside a different desk drawer, conclusion : no theft occurred.",
    "judgeEvaluation": {
      "correctVerdict": "Accepted",
      "keyPoints": [
        "reasonable doubt",
        "no direct evidence",
        "mens rea not proven",
        "multiple access points"
      ],
      "redFlags": [
        "assumed guilt",
        "overreliance on CCTV",
        "motive without proof"
      ],
      "reasoningHint": "Criminal liability requires intent and action beyond reasonable doubt.",
      "modelAnswer": "The evidence is circumstantial and does not conclusively establish theft. Multiple individuals had access, and the diary was later found misplaced. Reasonable doubt exists."
    },
    "tags": [
      "theft",
      "circumstantial",
      "school"
    ]
  },
  {
    "title": "The Locked Apartment Confession",
    "domain": "criminal",
    "difficulty": "medium",
    "description": "A late-night apartment fire results in a fatality. The accused confesses during police questioning, but inconsistencies in forensic evidence and procedural conduct raise questions about the reliability of the confession.",
    "facts": "On 12 September, at approximately 11:40 PM, a fire broke out in Apartment 3B of Oakridge Towers. The victim, a 34-year-old software engineer, was found unconscious and later pronounced dead due to smoke inhalation. The accused, a neighbour, was detained after allegedly confessing during an overnight interrogation. No eyewitness directly observed the act, and physical evidence presents conflicting timelines.",
    "timeline": [
      {
        "time": "10:55 PM",
        "event": "Victim is seen entering Apartment 3B by a neighbour returning from work."
      },
      {
        "time": "11:20 PM",
        "event": "Smoke detector alert reported by another resident on the same floor."
      },
      {
        "time": "11:40 PM",
        "event": "Fire services arrive and extinguish the fire."
      },
      {
        "time": "12:10 AM",
        "event": "Victim pronounced dead at the scene."
      },
      {
        "time": "1:30 AM",
        "event": "Accused is taken into custody for questioning."
      },
      {
        "time": "4:45 AM",
        "event": "Accused signs a written confession."
      }
    ],
    "evidence": [
      {
        "type": "Fire Investigation Report",
        "summary": "Fire determined to be caused by an accelerant near the kitchen entrance.",
        "content": "Chemical residue consistent with a common household solvent was detected. However, the report notes uncertainty regarding ignition timing due to ventilation patterns."
      },
      {
        "type": "Autopsy Report",
        "summary": "Cause of death determined as smoke inhalation.",
        "content": "Soot presence in the lungs indicates the victim was alive when the fire began. No blunt-force trauma or defensive injuries were observed."
      },
      {
        "type": "Confession Statement",
        "summary": "The accused admits to starting the fire after an argument.",
        "content": "The confession was recorded after approximately three hours of continuous questioning. No legal counsel was present during the initial phase."
      },
      {
        "type": "Surveillance Footage",
        "summary": "Camera shows accused entering the building earlier in the evening.",
        "content": "Footage confirms presence in the building at 9:30 PM but does not show entry into the victim\u2019s apartment."
      },
      {
        "type": "Forensic Lab Analysis",
        "summary": "Accelerant traces found on accused\u2019s jacket.",
        "content": "Trace amounts detected. The lab notes possible secondary transfer from shared laundry facilities."
      }
    ],
    "paperwork": [
      {
        "type": "Police Interrogation Log",
        "issuedBy": "City Police Department",
        "notes": "Questioning extended overnight. Breaks were irregular. Rights advisement timing is disputed."
      },
      {
        "type": "Search Authorization Record",
        "issuedBy": "Investigating Officer",
        "notes": "Apartment search conducted prior to formal warrant issuance, justified as exigent circumstances."
      }
    ],
    "suspects": [
      {
        "name": "Daniel Roe",
        "role": "Primary Accused",
        "personality": "Anxious, compliant",
        "notes": "Has no prior criminal record. Claims exhaustion and confusion during interrogation."
      },
      {
        "name": "Victor Lane",
        "role": "Former Business Partner of Victim",
        "personality": "Reserved, defensive",
        "notes": "Had an unresolved financial dispute with the victim two weeks prior."
      }
    ],
    "witnesses": [
      {
        "name": "Elaine Morris",
        "role": "Neighbour",
        "personality": "Alert but uncertain",
        "statement": "Heard raised voices earlier in the night but could not identify who was involved."
      },
      {
        "name": "Officer Mark Jensen",
        "role": "First Responding Officer",
        "personality": "Confident",
        "statement": "Believes the confession was voluntary and consistent with the evidence."
      }
    ],
    "twist": "Forensic reconstruction suggests the fire may have started earlier than the confession timeline implies, raising doubts about whether the accused was present at ignition.",
    "judgeEvaluation": {
      "correctVerdict": "Rejected",
      "keyPoints": [
        "confession reliability",
        "procedural safeguards",
        "corroboration required",
        "forensic timeline inconsistency",
        "secondary transfer possibility"
      ],
      "redFlags": [
        "blind reliance on confession",
        "ignoring warrant violation",
        "assuming presence equals guilt",
        "overstating forensic certainty"
      ],
      "reasoningHint": "A confession alone is insufficient unless shown to be voluntary and corroborated by independent evidence.",
      "modelAnswer": "Although the accused confessed, significant procedural irregularities undermine the reliability of the statement. The absence of counsel, prolonged interrogation, and inconsistencies between forensic timelines and the confession weaken the prosecution\u2019s case. Additionally, the accelerant evidence is inconclusive due to the possibility of secondary transfer. Without independent corroboration establishing actus reus and mens rea, the defence raises substantial doubt."
    }
  },
  {
    "title": "The Night of the Glass Staircase",
    "domain": "criminal",
    "difficulty": "hard",
    "description": "A powerful real estate magnate is found dead at the base of a glass staircase in his private penthouse. What initially appears to be an accidental fall soon reveals a web of manipulation, staged evidence, and competing narratives\u2014each carefully constructed to mislead investigators.",
    "facts": "On the night of 18 March, emergency services responded to a call from a luxury high-rise penthouse owned by Arvind Malhotra, a prominent real estate developer with ongoing legal and financial disputes. Malhotra was found dead at the base of an internal glass staircase leading to the private study. Four individuals were present in the penthouse that night, each with independent access, motive, and conflicting accounts of the events.",
    "timeline": [
      {
        "time": "8:45 PM",
        "event": "A private dinner begins inside the penthouse involving Malhotra, his business partner, his wife, and his legal advisor."
      },
      {
        "time": "9:30 PM",
        "event": "Argument reported between Malhotra and his business partner regarding an upcoming regulatory investigation."
      },
      {
        "time": "10:05 PM",
        "event": "House staff dismissed for the night. Only four individuals remain inside the penthouse."
      },
      {
        "time": "10:40 PM",
        "event": "Security logs record motion near the staircase. No camera coverage inside private areas."
      },
      {
        "time": "11:15 PM",
        "event": "Emergency call placed reporting a fall from the staircase."
      },
      {
        "time": "11:55 PM",
        "event": "Police arrive. Scene appears undisturbed except for shattered glass fragments."
      }
    ],
    "evidence": [
      {
        "type": "Glass Staircase Forensic Report",
        "summary": "Staircase shows impact fractures inconsistent with a single downward fall.",
        "content": "Forensic reconstruction suggests the glass railing fractured prior to the fall, not as a result of it. Micro-fractures indicate lateral force."
      },
      {
        "type": "Autopsy Report",
        "summary": "Cause of death determined as blunt force trauma combined with cervical injury.",
        "content": "Injuries suggest an initial blow prior to the fall. Time of death estimated between 10:45 PM and 11:10 PM."
      },
      {
        "type": "Blood Spatter Analysis",
        "summary": "Blood traces found on study carpet, not visible at first glance.",
        "content": "Pattern indicates bleeding occurred before the fall. Scene appears partially cleaned."
      },
      {
        "type": "Penthouse Security Logs",
        "summary": "Access logs show no external entry after 9:00 PM.",
        "content": "All suspects had internal access. No forced entry detected."
      },
      {
        "type": "Victim\u2019s Phone Records",
        "summary": "Deleted voice memo recovered from cloud backup.",
        "content": "Victim states: \u2018If anything happens tonight, it won\u2019t be an accident.\u2019"
      }
    ],
    "paperwork": [
      {
        "type": "Share Transfer Agreement (Draft)",
        "issuedBy": "Corporate Legal Firm",
        "notes": "Unsigned document suggests imminent transfer of controlling shares away from Malhotra."
      },
      {
        "type": "Regulatory Notice",
        "issuedBy": "Urban Development Authority",
        "notes": "Investigation scheduled for the following week. Severe financial penalties anticipated."
      },
      {
        "type": "Insurance Policy Amendment",
        "issuedBy": "Private Insurer",
        "notes": "Recent increase in accidental death coverage finalized three days prior."
      }
    ],
    "suspects": [
      {
        "name": "Rohan Mehta",
        "role": "Business Partner",
        "personality": "Strategic, composed",
        "notes": "Would gain full control of the company if Malhotra exited. Alibi relies on his own timeline."
      },
      {
        "name": "Naina Malhotra",
        "role": "Spouse",
        "personality": "Emotionally controlled, calculating",
        "notes": "Marriage reportedly strained. Beneficiary of insurance policy and share trust."
      },
      {
        "name": "Kabir Sood",
        "role": "Legal Advisor",
        "personality": "Methodical, precise",
        "notes": "Drafted multiple documents benefitting various parties. Claims neutrality."
      },
      {
        "name": "Ishaan Verma",
        "role": "Private Security Consultant",
        "personality": "Observant, guarded",
        "notes": "Disabled certain cameras earlier in the evening citing privacy concerns."
      }
    ],
    "witnesses": [
      {
        "name": "Rhea Kapoor",
        "role": "Penthouse Neighbor",
        "personality": "Alert but speculative",
        "statement": "Heard a sharp argument followed by a loud crash, but cannot confirm sequence."
      },
      {
        "name": "Emergency Dispatcher",
        "role": "First Contact",
        "personality": "Neutral",
        "statement": "Caller was unusually calm when reporting the incident."
      }
    ],
    "twist": "Reconstruction reveals the fall was staged to resemble an accident. The initial fatal injury occurred inside the study, and the body was moved to the staircase to exploit insurance and mislead investigators.",
    "judgeEvaluation": {
      "correctVerdict": "Rejected",
      "keyPoints": [
        "staged crime scene",
        "prior injury before fall",
        "mens rea inferred from planning",
        "financial motive supported by documents",
        "conscious concealment of evidence",
        "accident narrative disproved"
      ],
      "redFlags": [
        "accepting accident theory uncritically",
        "failure to analyze forensic sequence",
        "ignoring documentary motive",
        "treating suspects\u2019 alibis as independent"
      ],
      "reasoningHint": "Where forensic and documentary evidence contradict surface appearances, the court must prioritize reconstruction over narrative convenience.",
      "modelAnswer": "The evidence demonstrates that the death was not accidental. Forensic reports establish injuries preceding the fall, blood patterns reveal scene manipulation, and documentary evidence confirms strong financial motives. The coordinated staging of the scene indicates planning and intent. The defence argument that the fall was accidental fails when weighed against the totality of forensic, circumstantial, and documentary evidence."
    }
  },
  {
    "title": "The Vanishing Business Partner",
    "domain": "corporate",
    "difficulty": "medium",
    "description": "A startup co-founder disappears days before funding approval.",
    "facts": "Bank irregularities and sudden travel records raise suspicion.",
    "tags": [
      "fraud",
      "startup"
    ],
    "evidence": [
      {
        "type": "Bank Statement",
        "summary": "Large fund transfer made one day before disappearance."
      }
    ],
    "witnesses": [
      {
        "name": "CEO",
        "role": "Partner",
        "personality": "assertive",
        "statement": "We argued the night before he disappeared."
      }
    ]
  },
  {
    "title": "The Cipher Killer",
    "domain": "criminal",
    "difficulty": "hard",
    "description": "A serial killer leaves encrypted messages at crime scenes.",
    "facts": "The cipher resembles historical encryption patterns.",
    "tags": [
      "serial",
      "cipher",
      "premeditation"
    ],
    "evidence": [
      {
        "type": "Cipher Note",
        "summary": "A Greek-shift encoded message found at the scene."
      }
    ],
    "witnesses": [],
    "judgeEvaluation": {
      "keyPoints": [
        "pattern repetition indicates intent",
        "cipher demonstrates premeditation",
        "historical match strengthens inference"
      ],
      "redFlags": [
        "treating cipher as random",
        "ignoring repeated symbolic behavior"
      ],
      "modelAnswer": "The repeated use of structured encryption demonstrates intent and planning, supporting a finding of premeditation."
    }
  }
];

export default cases;

// Complete the two originally abbreviated files. These are fictional teaching records.
const partner=cases[3], note=cases[4];
partner.evidence[0].content='The transfer went to a regulated escrow account, not a personal account.';
partner.evidence.push({type:'Board minute',summary:'Funding conditions',content:'Two directors approved the escrow amount.'},{type:'Travel receipt',summary:'Ticket date',content:'The ticket predates the disagreement by six weeks.'});
partner.judgeEvaluation={keyPoints:['distinguish timing from intent','test approval and destination','consider prior travel plans'],redFlags:['treating disappearance as proof'],modelAnswer:'The board minute and escrow destination give an alternative explanation. Check the release instructions before alleging diversion.'};
note.witnesses=[{name:'Dev Rao',role:'Archivist',statement:'I published a photograph of the first note before the second appeared.'}];
note.evidence[0].content='Both notes share the same visible border and lettering.';
note.evidence.push({type:'Press clipping',summary:'Publication date',content:'The first note appeared in print before the second incident.'},{type:'Paper report',summary:'Source comparison',content:'Different paper batches. No individual source identified.'});
note.judgeEvaluation={keyPoints:['distinguish planning from identity','test the copycat explanation','seek independent corroboration'],redFlags:['assuming a shared author'],modelAnswer:'Repetition suggests planning, but publication enables imitation. No independent evidence establishes common authorship.'};
import {briefs} from "./extra.js"; cases.push(...briefs);
