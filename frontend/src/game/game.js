import depot from "./depot.webp";
import gig from "./gig.webp";
import studio from "./studio.webp";
import market from "./market.webp";
import harjit from "./harjit.webp";
import pia from "./pia.webp";
import { grade, score, status } from "./progress";
import { order, rooms, puzzle } from "./puzzles";
import hall from "./hall.webp";
import burn from "./burn.webp";
import lab from "./lab.webp";
import camera from "./camera.webp";
import press from "./press.webp";
import board from "./board.webp";
import vault from "./vault.webp";
import dark from "./dark.webp";
import ceo from "./ceo.webp";
import { coaching } from "./coaching";
import officeArt from "./office.webp";
import studyArt from "./study.webp";
import schoolArt from "./school.webp";
import trialArt from "./trial.webp";
import cast from "./cast.webp";
import css from "./style.css";
const art = {
  depot,
  gig,
  studio,
  market,
  harjit,
  pia,
  hall,
  burn,
  lab,
  camera,
  press,
  board,
  vault,
  dark,
  ceo,
  office: officeArt,
  study: studyArt,
  school: schoolArt,
  trial: trialArt,
};
export function mount(host, { docket, checkpoint }, member, go, sync, initial) {
  const root = host.shadowRoot || host.attachShadow({ mode: "open" });
  root.innerHTML =
    '<style></style><main id="stage"><div id="scene"></div><canvas id="fx" width="640" height="360" aria-hidden="true"></canvas><div id="ui"></div><small id="warning" role="status"></small></main>';
  root.querySelector("style").textContent = css.replace(
    "url(cast.webp)",
    "url(" + cast + ")",
  );
  let frame;
  const controller = new AbortController();
  const listen = (type, action) =>
    window.addEventListener(type, action, { signal: controller.signal });
  const ui = root.querySelector("#ui"),
    scene = root.querySelector("#scene"),
    canvas = root.querySelector("#fx"),
    ctx = canvas.getContext("2d");
  const key = "krino.night.v1",
    reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let walkId = 0;
  let data = { files: {}, sound: true },
    audio,
    screen = "title",
    room,
    player = true,
    pos = [342, 282],
    goal = pos,
    active,
    record,
    typing;
  const warn = () =>
    (root.querySelector("#warning").textContent =
      "Save unavailable • session only");
  try {
    const d = member ? checkpoint : JSON.parse(localStorage.getItem(key));
    if (
      d &&
      typeof d.files === "object" &&
      d.files &&
      !Array.isArray(d.files)
    ) {
      data.sound = d.sound !== false;
      for (const [i, c] of docket.entries()) {
        const f = d.files[i];
        if (
          f &&
          Array.isArray(f.found) &&
          f.found.every((x) => Number.isInteger(x) && c.clues[x]) &&
          Array.isArray(f.answers) &&
          f.answers.length <= 3 &&
          f.answers.every((x) => x === 1 || x === 0)
        ) {
          data.files[i] = {
            found: [...new Set(f.found)],
            matched: !!f.matched,
            pressed: !!f.pressed,
            rebutted: !!f.rebutted,
            miss: !!f.miss,
            answers: f.answers,
          };
        }
      }
      if (Number.isInteger(d.last) && data.files[d.last]) data.last = d.last;
    }
  } catch {
    warn();
  }
  function save() {
    try {
      if (member) sync(JSON.parse(JSON.stringify(data))).catch(warn);
      else localStorage.setItem(key, JSON.stringify(data));
    } catch {
      warn();
    }
  }
  function tone(hz = 392, duration = 0.13, delay = 0) {
    if (!data.sound || !window.AudioContext) return;
    try {
      audio ||= new AudioContext();
      if (audio.state === "suspended") audio.resume().catch(() => {});
      const o = audio.createOscillator(),
        g = audio.createGain(),
        t = audio.currentTime + delay;
      o.type = "triangle";
      o.frequency.value = hz;
      g.gain.setValueAtTime(0.08, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
      o.connect(g).connect(audio.destination);
      o.start(t);
      o.stop(t + duration);
    } catch {}
  }
  function el(parent, tag, text = "", cls = "") {
    const e = document.createElement(tag);
    e.className = cls;
    e.textContent = text;
    parent.append(e);
    return e;
  }
  function btn(p, label, fn, primary = false) {
    const b = el(p, "button", label, primary ? "primary" : "");
    b.onclick = () => {
      tone();
      fn();
    };
    return b;
  }
  function reset(name, background, walk = false) {
    clearInterval(typing);
    screen = name;
    player = walk;
    ui.replaceChildren();
    ui.className = name === "title" ? "shade" : "";
    if (room !== background) {
      room = background;
      scene.style.backgroundImage = "url(" + art[room] + ")";
      pos = goal = [335, 290];
    }
    scene.style.filter = name === "panel" ? "brightness(.44)" : "";
  }
  function sound(p) {
    const b = btn(p, "", () => {
      data.sound = !data.sound;
      save();
      b.textContent = data.sound ? "Sound on" : "Muted";
      if (data.sound) tone(660);
    });
    b.textContent = data.sound ? "Sound on" : "Muted";
  }
  function head(label) {
    const h = el(ui, "header");
    btn(h, "‹ Office", office);
    el(h, "b", label);
    sound(h);
  }
  function panel(title, caption = "KRINO   /   NIGHT COURT") {
    reset("panel", room || "office");
    const p = el(ui, "section", "", "panel");
    el(p, "small", caption);
    el(p, "h2", title);
    return p;
  }
  function chime(notes) {
    notes.forEach((n, i) => tone(n, 0.48, i * 0.116));
  }
  function title() {
    reset("title", "office");
    sound(el(ui, "header"));
    const t = el(ui, "section", "", "title");
    el(t, "small", "LEARN LAW THROUGH PLAY");
    el(t, "h1", "KRINO");
    el(t, "small", "◆   NIGHT COURT   ◆");
    const r = el(t, "div", "", "row");
    if (data.files[data.last]) btn(r, "Continue", () => start(data.last), true);
    btn(
      r,
      "Enter office",
      () => {
        chime([196, 294, 392, 466, 440]);
        office();
      },
      !data.files[data.last],
    );
    btn(r, "Puzzle lab", arcade);
    btn(r, "Law school", () => go("/learn"));
    btn(r, "Options", options);
  }
  function options() {
    const p = panel("Case notes");
    el(
      p,
      "p",
      "Pick Case files in the office. Solve two rooms, press the witness, then use an exhibit to challenge the claim. Earn 75 of 100 in the hearing to clear the case. Each solved room saves automatically.",
    );
    el(
      p,
      "p",
      "Fictional mysteries include theft, fire and non-graphic murder investigations. For practice only. Guest progress stays here. Signed-in checkpoints sync to your account.",
    );
    const r = el(p, "div", "", "row");
    btn(r, "Back", title);
    btn(r, "Erase saves", () => {
      const a = panel("Erase your campaign checkpoints?");
      btn(a, "Cancel", options);
      btn(a, "Erase permanently", () => {
        data = { files: {}, sound: true };
        save();
        title();
      });
    });
  }
  function spot(x, y, label, fn, seen = false) {
    const b = btn(ui, "", () => {
      goal = [x * 6.4, Math.max(232, y * 3.6 + 40)];
      if (reduced.matches) return fn();
      const token = ++walkId;
      ui.style.pointerEvents = "none";
      setTimeout(
        () => {
          ui.style.pointerEvents = "";
          if (token === walkId && b.isConnected) fn();
        },
        Math.min(720, 65 + Math.hypot(pos[0] - goal[0], pos[1] - goal[1]) * 2),
      );
    });
    b.className = "spot" + (seen ? " seen" : "");
    b.style.left = x + "%";
    b.style.top = canvas.offsetTop + (y * canvas.clientHeight) / 100 + "px";
    b.dataset.y = y;
    el(b, "span");
    if (label) el(b, "em", label);
    return b;
  }
  function office() {
    reset("office", "office", true);
    const h = el(ui, "header");
    btn(h, "‹ Title", title);
    el(h, "b", "CHAMBERS   /   11:47 PM");
    sound(h);
    spot(22, 49, "Case files", files);
    spot(53, 34, "Record", stats);
    spot(84, 46, "Law shelf", shelf);
    const f = el(ui, "footer");
    btn(f, "AI tools", () => go("/ai"));
    btn(f, "Flashcards", () => go("/law-flashcards"));
    btn(f, member ? "Dashboard" : "Login", () =>
      go(member ? "/dashboard" : "/login"),
    );
  }
  function shelf() {
    const p = panel("IRAC field guide");
    for (const line of [
      "Issue — What exactly is disputed?",
      "Rule — What principle should guide the decision?",
      "Application — Which exhibit changes the weight of the claim?",
      "Conclusion — What follows, and what is still uncertain?",
    ])
      el(p, "p", line);
    btn(p, "Worked examples", () => go("/learn"));
    btn(p, "Return", office);
  }
  function stats() {
    const p = panel("Hearing record");
    docket.forEach((c, i) =>
      el(p, "p", c.title + " · " + status(data.files[i], c)),
    );
    btn(p, "Return", office);
  }
  function files() {
    const p = panel("Case files", "TWO ROOMS   /   HEARING   /   CLOSING");
    const list = el(p, "div", "", "stack");
    for (const i of order) {
      const c = docket[i];
      if (!c) continue;
      btn(
        list,
        c.level + "   /   " + c.title + "   ·   " + status(data.files[i], c),
        () => start(i),
      );
    }
    if (!member)
      btn(list, "Login to unlock six more trials", () => go("/login"));
    btn(list, "‹ Return", office);
  }
  function arcade() {
    const p = panel("Puzzle lab", "PRACTICE ONLY   /   NO CASE CREDIT");
    const list = el(p, "div", "", "stack");
    const names = [
      "Paper trail • Locker PIN",
      "Power grid • CCTV",
      "Clock drift • Fracture match",
      "Ledger • Safe wheels",
      "Print press • Darkroom",
      "Truck route • Stage lock",
      "Pixel sketch • Print alignment",
    ];
    for (const i of order)
      btn(
        list,
        ["Easy", "Medium", "Hard", "Medium", "Hard", "Medium", "Hard"][i] +
          "   /   " +
          names[i],
        () => runRoom(i, 0, true),
      );
    btn(list, "Back", title);
  }
  function start(i) {
    data.last = i;
    active = docket[i];
    record = data.files[i] ||= { found: [], answers: [] };
    save();
    if (record.answers.length === 3) return verdict();
    if (record.rebutted) return argument();
    if (record.pressed) return witness();
    if (record.found.length) return investigate();
    dialog(
      rooms[i][0][0],
      active.face,
      active.name + "   /   " + rooms[i][0][1],
      active.call,
      [
        ["Learn the skill", teach],
        ["Investigate", investigate],
        ["Files", files],
      ],
    );
  }
  function teach() {
    const [name, idea, example, prompt] = coaching[data.last];
    const p = panel(name, "BEFORE YOU INVESTIGATE");
    el(p, "p", idea);
    el(p, "b", "Worked example");
    el(p, "p", example);
    el(p, "b", "Your task");
    el(p, "p", prompt);
    btn(p, "Investigate", investigate, true);
  }
  function dialog(bg, face, who, line, actions) {
    reset("dialog", bg);
    head(
      (bg === "trial"
        ? record.rebutted
          ? "4/4   "
          : "3/4   "
        : "Brief   /   ") + active.title,
    );
    const box = el(ui, "section", "", "dialog"),
      portrait = el(box, "div", "", "face");
    portrait.style.backgroundPosition =
      (face % 3) * 50 + "% " + (face > 2 ? 100 : 0) + "%";
    if ([3, 5, 6].includes(data.last) && face === active.face)
      Object.assign(portrait.style, {
        backgroundImage:
          "url(" + { 3: ceo, 5: harjit, 6: pia }[data.last] + ")",
        backgroundSize: "cover",
      });
    const copy = el(box, "div", "", "copy");
    el(copy, "b", who);
    const msg = el(copy, "p", line);
    if (!reduced.matches) {
      let j = 0;
      msg.style.minHeight = msg.offsetHeight + "px";
      msg.textContent = "";
      typing = setInterval(() => {
        msg.textContent = line.slice(0, ++j);
        if (j >= line.length) clearInterval(typing);
      }, 20);
      msg.onclick = () => {
        clearInterval(typing);
        msg.textContent = line;
      };
    }
    const r = el(copy, "div", "", "row");
    actions.forEach(([label, fn], i) => btn(r, label, fn, i === 0));
  }
  function investigate() {
    if (record.matched) return report(data.last, 1);
    runRoom(data.last, record.found.length ? 1 : 0, false);
  }
  const firstClues = [[2], [0, 3], [1, 2, 3], [1, 2], [0, 1], [0], [0]];
  function runRoom(i, phase, practice) {
    const [bg, name] = rooms[i][phase];
    reset("work", bg);
    const h = el(ui, "header");
    btn(h, practice ? "‹ Lab" : "‹ Files", practice ? arcade : files);
    el(
      h,
      "b",
      (practice ? "Practice " : "Stage ") +
        (phase + 1) +
        (practice ? "/2" : "/4") +
        "   •   " +
        name,
    );
    sound(h);
    const p = el(ui, "section", "", "bench " + bg);
    puzzle(i, phase, {
      el,
      btn,
      tone,
      p,
      practice,
      win() {
        chime([392, 523, 659]);
        if (practice) {
          const result = panel(
            phase ? "Practice complete" : "Room solved",
            name + "   /   PUZZLE LAB",
          );
          if (!phase) btn(result, "Next room", () => runRoom(i, 1, true), true);
          else if (i !== 6)
            btn(
              result,
              "Next challenge",
              () => runRoom(order[order.indexOf(i) + 1], 0, true),
              true,
            );
          btn(result, "Puzzle lab", arcade);
          btn(result, "Title", title);
          return;
        }
        record.found = phase ? active.clues.map((_, j) => j) : firstClues[i];
        record.matched = !!phase;
        save();
        report(i, phase);
      },
    });
  }
  function report(i, phase) {
    reset("report", rooms[i][phase][0]);
    const p = el(ui, "section", "", "bench");
    el(
      p,
      "small",
      "✓ ROOM " +
        (phase + 1) +
        " SOLVED   /   " +
        record.found.length +
        " OF " +
        active.clues.length +
        " CLUES",
    );
    el(p, "h2", phase ? "Ready for court" : "Evidence recovered");
    const ids = record.found.filter(
      (j) => !phase || !firstClues[i].includes(j),
    );
    for (const j of ids) {
      const [name, stamp, detail] = active.clues[j];
      el(p, "b", name + " • " + stamp);
      el(p, "p", detail);
    }
    if (phase) el(p, "p", coaching[i][3]);
    const row = el(p, "div", "", "row");
    btn(
      row,
      phase ? "Enter court" : "Go to " + rooms[i][1][1],
      phase ? witness : investigate,
      true,
    );
    btn(row, "Notebook", () => inventory(false));
    btn(row, "Files", files);
  }
  function inventory(present) {
    const p = panel(
      present ? "Challenge the claim" : "Evidence notebook",
      active.title,
    );
    if (present) el(p, "p", "“" + active.statement + "”");
    else if (!record.found.length)
      el(p, "p", "Solve the first room to collect exhibits.");
    const s = el(p, "div", "", "stack");
    record.found.forEach((i) => {
      const [name, stamp, detail] = active.clues[i];
      btn(s, name, () =>
        present
          ? challenge(i)
          : dialog(
              rooms[data.last][record.matched ? 1 : 0][0],
              0,
              stamp + "  /  " + name,
              detail,
              [
                ["Notebook", () => inventory(false)],
                ["Return", investigate],
              ],
            ),
      );
    });
    btn(s, "Back", present ? witness : investigate);
  }
  function witness() {
    dialog("trial", active.face, active.name, active.statement, [
      [
        record.pressed ? "Present evidence" : "Press witness",
        record.pressed ? () => inventory(true) : press,
      ],
      record.pressed
        ? ["Ask again", press]
        : ["Check notes", () => inventory(false)],
      ["Investigate", investigate],
    ]);
  }
  function press() {
    record.pressed = true;
    save();
    dialog("trial", active.face, active.name, active.press, [
      ["Present evidence", () => inventory(true)],
      ["Read claim", witness],
      ["Question with AI", () => go("brief", active.title)],
    ]);
  }
  function challenge(i) {
    if (i !== active.challenge) {
      record.miss = true;
      save();
      tone(124, 0.35);
      dialog(
        "trial",
        1,
        "Objection overruled",
        active.clues[i][0] +
          " does not answer the claim. " +
          coaching[data.last][3],
        [
          ["Try again", () => inventory(true)],
          ["Inspect clues", investigate],
        ],
      );
      return;
    }
    record.rebutted = true;
    save();
    tone(165, 0.32);
    tone(659, 0.45, 0.18);
    dialog(
      "trial",
      active.face,
      "Objection sustained  /  " + active.name,
      active.reaction,
      [["Closing argument", argument]],
    );
  }
  function argument() {
    const i = record.answers.length;
    if (i === 3) return verdict();
    const part = ["Issue", "Rule", "Conclusion"][i],
      p = panel(
        "4/4   •   " + part + "  /  " + (i + 1) + " of 3",
        active.title,
      );
    el(p, "p", active.clues[active.challenge][2]);
    const s = el(p, "div", "", "stack");
    active[part.toLowerCase()].forEach((line, j) =>
      btn(s, line, () => {
        record.answers.push(j);
        save();
        const ok = j === active.key[i];
        dialog(
          "trial",
          0,
          (ok ? "Supported" : "Reconsider") + "  /  " + part,
          active.why[i],
          [
            [i === 2 ? "Hear verdict" : "Next step", argument],
            [
              "Change answer",
              () => {
                record.answers.pop();
                save();
                argument();
              },
            ],
          ],
        );
      }),
    );
  }
  function verdict() {
    const n = score(record, active),
      pass = n >= 75;
    chime(pass ? [262, 330, 392, 523] : [330, 294, 196]);
    reset("result", "trial");
    const p = el(ui, "section", "", "panel result");
    el(p, "small", active.title);
    el(
      p,
      "h2",
      pass ? "✓ CASE CLEARED" : "REVISION NEEDED",
      pass ? "success" : "retry",
    );
    el(p, "b", n + "/100   •   75 to clear");
    el(p, "p", active.why[2]);
    const results = grade(record, active);
    el(
      p,
      "p",
      ["Issue", "Rule", "Application", "Conclusion"]
        .map((name, j) => (results[j] ? "✓ " : "× ") + name)
        .join("   •   "),
    );
    const r = el(p, "div", "", "row"),
      next = order.find(
        (i) => docket[i] && status(data.files[i], docket[i]).indexOf("✓") !== 0,
      );
    if (!pass)
      btn(
        r,
        "Retry hearing",
        () => {
          Object.assign(record, {
            pressed: false,
            rebutted: false,
            answers: [],
            miss: false,
          });
          save();
          witness();
        },
        true,
      );
    else if (next !== undefined) btn(r, "Next case", () => start(next), true);
    else if (!member) btn(r, "Login for more cases", () => go("/login"));
    else el(p, "b", "All seven cases cleared");
    btn(r, "IRAC review", review);
    btn(r, "Write your own IRAC", () => go("brief", active.title));
    btn(r, "Case files", files);
  }
  function review() {
    const p = panel(
        "IRAC  /  " + score(record, active) + "%",
        "LOCAL PRACTICE   •   " + active.title,
      ),
      results = grade(record, active);
    ["Issue", "Rule", "Application", "Conclusion"].forEach((name, i) =>
      el(
        p,
        "p",
        (results[i] ? "✓ " : "× ") +
          name +
          "  ·  " +
          [
            active.why[0],
            active.why[1],
            (record.miss ? "Needed a retry. " : "") +
              active.clues[active.challenge][2],
            active.why[2],
          ][i],
      ),
    );
    const r = el(p, "div", "", "row");
    el(p, "p", coaching[data.last][4]);
    btn(r, "Study this skill", () => go("/learn?lesson=" + data.last));
    btn(r, "Case files", files, true);
    btn(r, "Replay", () => {
      const a = panel("Replace this result?");
      btn(a, "Cancel", review);
      btn(a, "Restart case", () => {
        delete data.files[data.last];
        start(data.last);
      });
    });
  }
  ui.addEventListener("pointerdown", (e) => {
    if (player && e.target === ui) {
      const r = canvas.getBoundingClientRect();
      goal = [
        Math.max(20, Math.min(620, ((e.clientX - r.left) * 640) / r.width)),
        Math.max(220, Math.min(326, ((e.clientY - r.top) * 360) / r.height)),
      ];
    }
  });
  listen("keydown", (e) => {
    const v = {
      ArrowUp: [0, -28],
      ArrowDown: [0, 28],
      ArrowRight: [32, 0],
      ArrowLeft: [-32, 0],
    }[e.key];
    if (player && v) {
      e.preventDefault();
      goal = [
        Math.min(620, Math.max(20, goal[0] + v[0])),
        Math.min(326, Math.max(220, goal[1] + v[1])),
      ];
    }
  });
  const colors = {
    h: "#19131e",
    l: "#64404a",
    s: "#e59971",
    w: "#fff2c7",
    c: "#1c2840",
    b: "#384969",
    g: "#df9c49",
  };
  const sprite = [
    "   hhhhh  ",
    "  hhllhhh ",
    " hhlhhhhhh",
    " hhsssshhl",
    " hhshhshhh",
    " hhshshshh",
    " hhhssshhh",
    " hbcwwwcbh",
    " bccwcwccb",
    " bcccwcccb",
    " bcccgcccb",
    " scccgcccs",
    " hccccccch",
    " hbbbbbbbh",
  ];
  let previous = 0;
  function animate(t) {
    frame = requestAnimationFrame(animate);
    if (t - previous < 32) return;
    const dt = Math.min(55, t - previous);
    previous = t;
    ctx.clearRect(0, 0, 640, 360);
    if (!reduced.matches) {
      if (room === "office") {
        ctx.fillStyle = "rgba(164,215,246,.42)";
        for (let i = 0; i < 65; i++) {
          const y = (i * 79 + t * 0.115) % 96;
          ctx.fillRect(185 + ((i * 73 - y * 0.15) % 285), y + 34, 1, 5);
        }
      }
      for (let i = 0; i < 40; i++) {
        ctx.fillStyle =
          "rgba(255,208,117," + (0.34 + 0.28 * Math.sin(i + t / 950)) + ")";
        ctx.fillRect(
          (((i * 157) % 640) + Math.sin(t / 1500 + i) * 7) | 0,
          (i * 97 + 360 - ((t / 115) % 360)) % 360,
          1.4,
          1.4,
        );
      }
    }
    if (!player) return;
    const dx = goal[0] - pos[0],
      dy = goal[1] - pos[1],
      dist = Math.hypot(dx, dy),
      moving = dist > 1;
    if (moving) {
      const step = reduced.matches ? 1 : Math.min(1, (dt * 0.51) / dist);
      pos = [pos[0] + dx * step, pos[1] + dy * step];
    }
    ctx.save();
    ctx.translate(Math.round(pos[0]), Math.round(pos[1]));
    ctx.fillStyle = "#07081699";
    ctx.beginPath();
    ctx.ellipse(0, 1, 21, 5, 0, 0, 7);
    ctx.fill();
    const stride = moving ? Math.round(Math.sin(t / 70) * 3) : 0;
    for (let i of [-1, 1]) {
      ctx.fillStyle = "#141422";
      ctx.fillRect(i * 6 - 4, -13, 8, 12 + i * stride);
      ctx.fillStyle = "#382431";
      ctx.fillRect(i * 6 - 5, -3 + i * stride, 10, 4);
    }
    ctx.translate(
      -15,
      -54 +
        (moving
          ? Math.abs(stride)
          : reduced.matches
            ? 0
            : Math.round(Math.sin(t / 450))),
    );
    sprite.forEach((row, y) =>
      [...row].forEach((v, x) => {
        if (colors[v]) {
          ctx.fillStyle = colors[v];
          ctx.fillRect(x * 3, y * 3, 3, 3);
        }
      }),
    );
    ctx.restore();
  }
  if (initial === "files") files();
  else if (initial === "office") office();
  else if (Number.isInteger(initial) && docket[initial]) start(initial);
  else title();
  frame = requestAnimationFrame(animate);
  listen("resize", () =>
    ui
      .querySelectorAll(".spot")
      .forEach(
        (b) =>
          (b.style.top =
            canvas.offsetTop +
            (Number(b.dataset.y) * canvas.clientHeight) / 100 +
            "px"),
      ),
  );

  return () => {
    controller.abort();
    cancelAnimationFrame(frame);
    clearInterval(typing);
    walkId++;
    audio?.close();
    root.replaceChildren();
  };
}
