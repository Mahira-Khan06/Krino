const docket = [
  {
    title: "The Missing Diary",
    level: "Easy",
    room: "school",
    place: "Debate hall",
    face: 2,
    name: "Taylor Brook",
    call: "My diary was under the desk at 3:10. At four it was gone. Now everyone is blaming my debate rival.",
    clues: [
      [
        "Hall camera",
        "15:32   CAM 03",
        "A green blazer passes the door. Several debate teams wear that colour. The face is blurred.",
        82,
        22,
      ],
      [
        "Door register",
        "15:18   •   15:27   •   15:49",
        "Coordinator key. Maintenance override. Manual opening. Three ways in, no name for the last entry.",
        46,
        36,
      ],
      [
        "Torn page",
        "BIN   /   ROW 1",
        "“If I lose the captaincy…” The paper matches the diary. No date. No signature.",
        81,
        48,
      ],
    ],
    statement:
      "I saw green in the corridor. That has to be the rival. Nobody else wore that colour.",
    press: "I was at the far end of the hall. I never actually saw a face.",
    challenge: 0,
    reaction: "Three teams? Then I can only tell you the colour.",
    issue: [
      "Does the blazer identify the person?",
      "Who should lead the debate?",
    ],
    rule: [
      "A possible motive settles identity.",
      "A shared trait needs corroboration.",
    ],
    conclusion: [
      "Name the rival as the thief.",
      "The identification is unsafe. Search the other desks.",
    ],
    key: [0, 1, 1],
    why: [
      "The issue is identity, not rivalry.",
      "A motive cannot place someone in the room.",
      "A second drawer holds the diary. There is no proof the rival took it.",
    ],
  },
  {
    title: "The Locked Apartment Confession",
    level: "Medium",
    room: "study",
    place: "Fire inquiry",
    face: 3,
    name: "Elaine Morris",
    call: "My neighbour confessed after a fire. The officer said the camera put him inside. Can you check that?",
    clues: [
      [
        "Solvent report",
        "LAB   /   A12",
        "Residue matches a household solvent. Shared laundry could transfer it.",
        21,
        59,
      ],
      [
        "Interview tape",
        "00:00 — 03:04",
        "Three hours of continuous questions. No counsel during the first phase. The timing deserves scrutiny.",
        48,
        34,
      ],
      [
        "Lobby camera",
        "21:30   CAM 01",
        "Daniel enters the building. The lens ends at the stairs. No apartment door is visible.",
        83,
        54,
      ],
      [
        "Fire report",
        "IGNITION   /   UNKNOWN",
        "Ventilation makes the ignition time uncertain. It may predate the lobby footage.",
        12,
        36,
      ],
    ],
    statement:
      "The footage proves Daniel entered that apartment. So the confession must be right.",
    press:
      "I heard shouting through the wall. I could not tell whose voices they were.",
    challenge: 2,
    reaction: "You’re right. I repeated what I heard about the camera.",
    issue: [
      "Did Daniel live nearby?",
      "Does independent evidence confirm the confession?",
    ],
    rule: [
      "Check reliability against independent facts.",
      "Any signed statement settles every detail.",
    ],
    conclusion: [
      "Seek an ignition timeline and test the interview.",
      "A lobby visit proves the fire was deliberate.",
    ],
    key: [1, 0, 0],
    why: [
      "The disputed point is independent confirmation.",
      "The circumstances of questioning and the physical record matter.",
      "The camera stops at the lobby. Neither the residue nor the uncertain timing fills that gap.",
    ],
  },
  {
    title: "The Night of the Glass Staircase",
    level: "Hard",
    room: "study",
    place: "Penthouse",
    face: 4,
    name: "Rhea Kapoor",
    call: "They say the railing gave way during a fall. The family wants the room cleared by dawn. Look closely.",
    clues: [
      [
        "Railing fracture",
        "GLASS   /   G07",
        "Lateral microfractures predate the fall. The first damage came before impact.",
        86,
        54,
      ],
      [
        "Study carpet",
        "TRACE   /   G08",
        "A partially cleaned blood trail begins inside the study.",
        49,
        68,
      ],
      [
        "Phone record",
        "22:38   OUTGOING",
        "“If anything happens tonight, it won’t be an accident.” The recipient cannot identify a suspect.",
        23,
        58,
      ],
      [
        "Entry record",
        "SECURITY   /   G11",
        "Four people had internal access. The outer lock was intact.",
        63,
        28,
      ],
      [
        "Medical file",
        "22:45 — 23:10",
        "A separate injury preceded the fall. The examiner cannot identify the assailant.",
        14,
        32,
      ],
    ],
    statement:
      "The railing was intact until the fall. The impact must have made the first crack.",
    press: "I heard an argument and a crash. I did not see the glass break.",
    challenge: 0,
    reaction:
      "Then the first crack was earlier. I assumed the noise explained everything.",
    issue: [
      "Who inherits the apartment?",
      "Can the fall alone explain the damage?",
    ],
    rule: [
      "A confident account outweighs physical traces.",
      "Test the order of injuries against the scene.",
    ],
    conclusion: [
      "Challenge the accident theory. Identity remains open.",
      "Accuse the last caller immediately.",
    ],
    key: [1, 1, 0],
    why: [
      "Reconstruct events before assigning a motive.",
      "The sequence can disprove an account without naming a suspect.",
      "The early injury, cleaning and damaged rail suggest staging. Access alone does not identify who did it.",
    ],
  },
  {
    title: "The Vanishing Business Partner",
    level: "Medium",
    room: "office",
    place: "Board archive",
    face: 4,
    name: "The CEO",
    call: "Our co-founder vanished after a huge payment. Investors want a name before the opening bell.",
    clues: [
      [
        "Wire receipt",
        "BANK   /   08:42",
        "Destination confirmed as an escrow account. The release instructions are missing.",
        23,
        54,
      ],
      [
        "Board minute",
        "RESOLUTION   /   17",
        "Two directors signed off on an escrow payment of exactly this amount.",
        86,
        39,
      ],
      [
        "Ticket stub",
        "BOOKED   /   06 MAY",
        "The trip was booked six weeks before the argument.",
        49,
        32,
      ],
    ],
    statement:
      "I know we argued. But the real proof is that the money went straight into his private account.",
    press:
      "I saw the debit notification. I never opened the beneficiary record.",
    challenge: 0,
    reaction:
      "Escrow? Get the release instructions before I call the investors.",
    issue: ["Was the payment diverted?", "Was the CEO angry?"],
    rule: [
      "Check authority and who benefited.",
      "Treat every departure as evidence of fraud.",
    ],
    conclusion: [
      "The argument proves diversion.",
      "Trace the escrow release before alleging fraud.",
    ],
    key: [0, 0, 1],
    why: [
      "Identify the transaction at issue.",
      "Follow the authorisation and destination together.",
      "The board approved escrow. The payment record does not say who ultimately received the funds.",
    ],
  },
  {
    title: "The Cipher Killer",
    level: "Hard",
    room: "study",
    place: "Archive room",
    face: 5,
    name: "Dev Rao • Archivist",
    call: "Two scenes. Two identical symbols. The papers want to link the cases. Find out who could have seen the first note.",
    clues: [
      [
        "First note",
        "EXHIBIT   /   01",
        "A distinctive double border and a crooked star appear on the note.",
        19,
        59,
      ],
      [
        "Paper report",
        "LAB   /   02",
        "Different paper batches. No source unique to either writer.",
        49,
        66,
      ],
      [
        "Newspaper",
        "14 JUL   /   MORNING",
        "A full photograph of the first note, including its border, ran two days before the second incident.",
        62,
        30,
      ],
      [
        "Second note",
        "16 JUL   /   23:10",
        "The visible border and star match. The reverse side is blank.",
        85,
        51,
      ],
    ],
    statement:
      "Only the original writer could have known about that crooked star.",
    press: "I sent the editor a photograph. I thought they would crop it.",
    challenge: 2,
    reaction: "They printed the whole thing. Anyone could have copied it.",
    issue: [
      "Does the repeated detail establish a shared author?",
      "Which newspaper sells more copies?",
    ],
    rule: [
      "A rare symbol always identifies its author.",
      "Check whether the detail was public before inferring identity.",
    ],
    conclusion: [
      "Planning is plausible. Seek an unpublished link.",
      "The same writer is the only possible explanation.",
    ],
    key: [0, 1, 0],
    why: [
      "Authorship is the disputed inference.",
      "A distinctive detail loses identifying value once it becomes public.",
      "The timing leaves room for imitation. Independent evidence is needed to connect the incidents.",
    ],
  },
];

const comparisons = [
  [
    "Find the green blazer from CAM 03 in the team catalogue.",
    ["Team A", "Team B", "Team C"],
    ["#185749", "#88333b", "#233459"],
    0,
    "Same trim, same colour. A uniform cannot name its owner.",
  ],
  [
    "Which frame puts Daniel inside the building but outside the apartment?",
    ["21:21", "21:30", "21:46"],
    ["Street • Daniel", "Lobby • Daniel", "Hall • empty"],
    1,
    "The lobby camera stops before the stairs. No frame shows the apartment door.",
  ],
  [
    "The fall was logged at 23:04. Find damage already visible before impact.",
    ["23:05", "23:06", "23:02"],
    ["Shards on rug", "Rail missing", "Crack in rail"],
    2,
    "The earlier photograph shows a crack while the railing is still standing.",
  ],
  [
    "Match the transfer slip to its destination. The bank reference ends in 417.",
    ["741", "417", "471"],
    ["Private • 741", "Escrow • 417", "Payroll • 471"],
    1,
    "The beneficiary is an escrow service. The release record is still missing.",
  ],
  [
    "Which publication could have inspired a copy before 16 July?",
    ["14 JUL", "17 JUL", "19 JUL"],
    ["Full star", "Close-up", "Sketch"],
    0,
    "The uncropped star was already public two days before the second incident.",
  ],
];
export {docket,comparisons};
import {extra} from "./extra.js";docket.push(...extra);
