export const rooms = [
  [
    ["school", "Debate room"],
    ["hall", "East lockers"],
  ],
  [
    ["burn", "Flat 12"],
    ["camera", "Surveillance"],
  ],
  [
    ["study", "The study"],
    ["lab", "Glass lab"],
  ],
  [
    ["board", "Boardroom"],
    ["vault", "Escrow vault"],
  ],
  [
    ["press", "Press floor"],
    ["dark", "Darkroom"],
  ],
  [
    ["depot", "Rail depot"],
    ["gig", "Festival stage"],
  ],
  [
    ["studio", "Art studio"],
    ["market", "Night market"],
  ],
];
export const order = [0, 1, 3, 5, 2, 4, 6];
export function puzzle(i, phase, { el, btn, tone, p, win, practice }) {
  const title = el(p, "h2"),
    instruction = el(p, "p"),
    surface = el(p, "div", "", "surface"),
    msg = el(p, "div", "", "feedback"),
    actions = el(p, "div", "", "row");
  msg.setAttribute("role", "status");
  function brief(name, task, hint) {
    title.textContent = name;
    instruction.textContent = task;
    btn(actions, "Hint", () => (msg.textContent = hint));
  }
  function test(label, condition, feedback, success = win) {
    btn(
      actions,
      label,
      () => {
        if (condition()) return success();
        tone(135, 0.3);
        msg.textContent = feedback();
      },
      true,
    );
  }
  function strip(text) {
    return el(surface, "div", text, "readout");
  }
  function range(name, min, max, value, change) {
    const label = el(surface, "label", name),
      input = el(label, "input");
    Object.assign(input, { type: "range", min, max, value });
    input.oninput = () => change(+input.value);
  }
  function pin(answer, clue) {
    strip(clue);
    const lcd = strip("– – – –"),
      pad = el(surface, "div", "", "pad");
    let code = "";
    for (const key of "123456789←0✓")
      btn(
        pad,
        key,
        () => {
          if (key === "✓") {
            if (code === answer) return win();
            msg.textContent =
              "Lock still engaged. Check the order of the digits.";
            tone(112);
            code = "";
          } else if (key === "←") code = code.slice(0, -1);
          else if (code.length < 4) code += key;
          lcd.textContent = code.padEnd(4, "–").split("").join(" ");
        },
        key === "✓",
      );
  }
  if (i === 5 && !phase) {
    brief(
      "Route the truck",
      "Choose the fastest open route. The truck left at 17:35.",
      "Add both legs. Flooded streets are closed.",
    );
    let pick = -1;
    const routes = [
      "Old bridge   8 + 9 min   FLOODED",
      "Canal   12 + 23 min",
      "Hill   24 + 15 min",
      "Market   17 + 21 min",
    ];
    const options = routes.map((v, j) => {
      const b = btn(surface, v, () => {
        pick = j;
        options.forEach((x, k) => x.setAttribute("aria-pressed", k === j));
      });
      b.className = "ledger";
      return b;
    });
    test(
      "Trace route",
      () => pick === 1,
      () =>
        pick === 0 ? "The bridge is closed." : "Check both legs of each route.",
    );
  } else if (i === 5) {
    brief(
      "Stage time lock",
      "Enter arrival in 24-hour time. The truck never stopped.",
      "Carry the minutes into the next hour.",
    );
    pin("1810", "17:35   +   35 minutes");
  } else if (i === 6 && !phase) {
    brief(
      "Rebuild the sketch",
      "Match the lit squares to the reference. Each tap flips a whole row and column, including their shared square once.",
      "Start from reset. Tap the top middle, the lower left and the middle right.",
    );
    strip("■ · ■   /   · ■ ■   /   ■ ■ ·");
    const grid = el(surface, "div", "", "lamps");
    grid.style.gridTemplateColumns = "repeat(3,1fr)";
    const target = [1, 0, 1, 0, 1, 1, 1, 1, 0];
    let bits = [];
    function flip(j) {
      bits = bits.map((v, k) =>
        k % 3 === j % 3 || Math.floor(k / 3) === Math.floor(j / 3) ? 1 - v : v,
      );
    }
    const cells = target.map((_, j) =>
      btn(grid, "", () => {
        flip(j);
        draw();
      }),
    );
    function draw() {
      cells.forEach((b, k) => {
        b.classList.toggle("lit", !!bits[k]);
        b.textContent = bits[k] ? "■" : "·";
        b.setAttribute(
          "aria-label",
          "Cell " + (k + 1) + (bits[k] ? " on" : " off"),
        );
      });
    }
    function reset() {
      bits = target.slice();
      [1, 6, 5].forEach(flip);
      draw();
    }
    btn(actions, "Reset", reset);
    reset();
    test(
      "Develop sketch",
      () => bits.join("") === target.join(""),
      () => "Read the reference one row at a time.",
    );
  } else if (i === 6) {
    brief(
      "Print registration",
      "Move the rival’s print over the original. Align the two moons, then compare the wings.",
      "Centre the smaller ring on the large ring.",
    );
    const page = el(surface, "div", "", "scope");
    let x = -3,
      y = 2;
    for (const colour of ["#86e3da", "#ffc76b"]) {
      const moon = el(page, "div", "", "moon");
      moon.style.color = colour;
      if (colour === "#86e3da") {
        moon.style.transform = "translate(20px,-10px)";
        continue;
      }
      moon.classList.add("rival");
      function move() {
        moon.style.transform = "translate(" + x * 10 + "px," + y * 10 + "px)";
      }
      range("Horizontal", -5, 5, x, (v) => {
        x = v;
        move();
      });
      range("Vertical", -3, 3, y, (v) => {
        y = v;
        move();
      });
      move();
    }
    test(
      "Compare wings",
      () => x === 2 && y === -1,
      () => "Centre both rings. The wings will differ.",
    );
  } else if (i === 0 && phase === 0) {
    brief(
      "Torn camera log",
      "Drag the strips into a sentence, or tap two to swap them.",
      "Read from top to bottom. Start with the camera number.",
    );
    const words = [
        "Camera 03 recorded",
        "a green blazer",
        "at 15:",
        "32 in the hall.",
      ],
      pieces = [2, 0, 3, 1];
    let picked = -1;
    const list = el(surface, "div", "", "strips");
    function swap(a, b) {
      [pieces[a], pieces[b]] = [pieces[b], pieces[a]];
      picked = -1;
      paint();
      tone(550);
    }
    function paint() {
      list.replaceChildren();
      pieces.forEach((n, k) => {
        const b = btn(list, words[n], () => {
          if (picked >= 0) return swap(picked, k);
          picked = k;
          b.classList.add("picked");
        });
        b.onpointerdown = (e) => {
          b.setPointerCapture(e.pointerId);
          const y = e.clientY;
          b.onpointermove = (m) => {
            b.style.zIndex = 2;
            b.style.transform = "translateY(" + (m.clientY - y) + "px)";
          };
          b.onpointerup = (m) => {
            b.style.cssText = "";
            b.onpointermove = null;
            const j = [...list.children].findIndex((x) => {
              const r = x.getBoundingClientRect();
              return m.clientY >= r.top && m.clientY <= r.bottom;
            });
            if (j >= 0 && j !== k) swap(k, j);
          };
          b.onpointercancel = () => {
            b.style.cssText = "";
            b.onpointermove = null;
          };
        };
      });
    }
    paint();
    test(
      "Join strips",
      () => pieces.every((n, k) => n === k),
      () =>
        pieces.filter((n, k) => n === k).length + " of 4 strips in position.",
    );
  } else if (i === 0) {
    brief(
      "Locker 03",
      "Open the camera archive. Use the sighting time in 24-hour format.",
      "3 PM is 15 hours. Keep the minutes unchanged.",
    );
    pin("1532", "CAM 03   •   3:32 PM");
  } else if ((i === 1 && !phase) || (i === 4 && !phase)) {
    const hard = i === 4,
      n = hard ? 4 : 3;
    brief(
      hard ? "Restart the press" : "Restore the recorder",
      "Light every " +
        (hard ? "print head" : "fuse") +
        ". A switch flips itself and its horizontal " +
        (hard ? "and vertical " : "") +
        "neighbours.",
      hard
        ? "Work downwards. Tap below each dark lamp to fix the row above. Reset and try a different top row if needed."
        : "Use the two outer switches.",
    );
    const grid = el(surface, "div", "", "lamps");
    grid.style.gridTemplateColumns = "repeat(" + n + ",1fr)";
    const lamps = Array.from({ length: hard ? 16 : 3 }, (_, k) =>
      btn(grid, "", () => {
        flip(k);
        draw();
      }),
    );
    let lights;
    function flip(k) {
      lamps.forEach((_, j) => {
        if (
          Math.abs((k % n) - (j % n)) +
            Math.abs(Math.floor(k / n) - Math.floor(j / n)) <=
          1
        )
          lights[j] = !lights[j];
      });
    }
    function draw() {
      lamps.forEach((b, j) => {
        b.textContent = lights[j] ? "●" : "○";
        b.setAttribute(
          "aria-label",
          "Switch " + (j + 1) + (lights[j] ? " lit" : " dark"),
        );
        b.classList.toggle("lit", lights[j]);
      });
    }
    if (hard)
      btn(actions, "Guide", () => {
        reset();
        msg.textContent =
          "From reset, tap row 1 column 2, then row 2 columns 1 and 3, row 3 column 2 and row 4 column 3.";
      });
    function reset() {
      lights = lamps.map(() => true);
      (hard ? [1, 4, 6, 9, 14] : [0, 2]).forEach(flip);
      draw();
    }
    reset();
    btn(actions, "Reset", reset);
    test(
      "Power up",
      () => lights.every(Boolean),
      () => lights.filter((v) => !v).length + " still dark.",
    );
  } else if (i === 1) {
    brief(
      "Find the frame",
      "Scrub through the footage. Freeze the visitor directly under the lobby arch.",
      "Line up the figure with the centre mark.",
    );
    const display = strip(""),
      frame = el(surface, "div", "", "film"),
      man = el(frame, "div", "", "visitor");
    let t;
    function move(v) {
      t = v;
      man.classList.toggle("stride", v % 2 !== 0);
      display.textContent = "CAM 01   •   21:" + v;
      man.style.left = (v - 20) * 5 + "%";
    }
    move(22);
    range("Playback", 20, 40, t, move);
    test(
      "Freeze frame",
      () => t === 30,
      () =>
        t < 30 ? "Too early. Advance the tape." : "Too late. Rewind a little.",
    );
  } else if (i === 3 && !phase) {
    brief(
      "Audit resolution 17",
      "Select the two ESCROW lines signed by both directors. Exclude duplicates marked VOID.",
      "Both signatures must appear on the same valid row.",
    );
    const selected = new Set();
    [
      "ESCROW   1,240    A + B",
      "ESCROW   1,240    VOID",
      "TRAVEL     800    A + B",
      "ESCROW   2,400    A",
      "ESCROW     860    A + B",
    ].forEach((row, j) => {
      const b = btn(surface, row, () => {
        selected.has(j) ? selected.delete(j) : selected.add(j);
        b.setAttribute("aria-pressed", selected.has(j));
      });
      b.className = "ledger";
    });
    test(
      "Reconcile",
      () => selected.size === 2 && selected.has(0) && selected.has(4),
      () => "Check the account, signatures and cancellation stamp.",
    );
  } else if (i === 3) {
    brief(
      "Release safe",
      "Set the four wheels to the approved total less the fee.",
      "Add both amounts first, then subtract 75. Read left to right.",
    );
    strip("1,240  +  860    /    Fee 75");
    const dials = el(surface, "div", "", "dials"),
      nums = [0, 0, 0, 0];
    nums.forEach((_, j) => {
      const d = el(dials, "div"),
        step = (x) => {
          nums[j] = (nums[j] + x + 10) % 10;
          value.textContent = nums[j];
          if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
            value.animate(
              [
                { transform: "rotateX(" + x * 80 + "deg)" },
                { transform: "none" },
              ],
              130,
            );
        };
      btn(d, "+", () => step(1)).setAttribute(
        "aria-label",
        "Increase wheel " + (j + 1),
      );
      const value = el(d, "strong", "0");
      btn(d, "−", () => step(-1)).setAttribute(
        "aria-label",
        "Decrease wheel " + (j + 1),
      );
    });
    test(
      "Turn handle",
      () => nums.join("") === "2025",
      () => "The bolts held. Check the net amount.",
    );
  } else if (i === 2 && !phase) {
    brief(
      "Rebuild the last hour",
      "Place the four events in order. The study clock ran 12 minutes fast. The phone ran 5 minutes slow.",
      "Convert each reading to real time. Subtract 12 for the study and add 5 for the phone.",
    );
    const timeline = strip("—   →   —   →   —   →   —"),
      seq = [];
    const cards = [
      "A   Study   22:55   Alarm",
      "B   Lobby   22:40   Entry",
      "C   Phone   22:33   Call",
      "D   Lobby   23:04   Fall",
    ].map((label, j) =>
      btn(surface, label, () => {
        seq.push(j);
        cards[j].disabled = true;
        timeline.textContent = seq.map((k) => "ABCD"[k]).join(" → ");
      }),
    );
    cards.forEach((b) => (b.className = "ledger"));
    btn(actions, "Undo", () => {
      if (seq.length) cards[seq.pop()].disabled = false;
      timeline.textContent = seq.map((k) => "ABCD"[k]).join(" → ") || "—";
    });
    test(
      "Log times",
      () => seq.join("") === "2103",
      () => "Check the drift on both clocks. The lobby clock is accurate.",
    );
  } else if (i === 2) {
    brief(
      "Match the fracture",
      "Slide and rotate the amber trace until it covers the blue reference.",
      "Align the centres first, then match the angle.",
    );
    strip("BLUE   23:02 photo    /    FALL   23:04");
    const scope = el(surface, "div", "", "scope");
    let x = 0,
      y = 0,
      r = 0;
    for (let j = 0; j < 2; j++) {
      const trace = el(scope, "div", "", "trace");
      trace.style.background = j ? "#ffaf57" : "#6cecff";
      if (!j) {
        trace.style.transform = "translate(30px,-20px) rotate(45deg)";
        continue;
      }
      function update() {
        trace.style.transform =
          "translate(" +
          x * 10 +
          "px," +
          y * 10 +
          "px) rotate(" +
          r * 15 +
          "deg)";
      }
      range("Horizontal", -6, 6, 0, (v) => {
        x = v;
        update();
      });
      range("Vertical", -4, 4, 0, (v) => {
        y = v;
        update();
      });
      range("Angle", -6, 6, 0, (v) => {
        r = v;
        update();
      });
    }
    test(
      "Compare",
      () => x === 3 && y === -2 && r === 3,
      () =>
        "Blue edges remain. " +
        (x !== 3
          ? "Adjust horizontally."
          : y !== -2
            ? "Adjust vertically."
            : "Rotate the trace."),
    );
  } else {
    brief(
      "Develop the negative",
      "Steady both meters at zero to reveal the print date. Each control affects both meters.",
      "Exposure adds to both meters. Contrast adds to red and subtracts from blue.",
    );
    const photo = strip(""),
      meters = strip("");
    let a = 2,
      b = 7;
    function update() {
      let red = a + b - 10,
        blue = a - b - 4;
      meters.textContent = "RED " + red + "    /    BLUE " + blue;
      photo.textContent = "★   " + (practice ? "09 SEP" : "14 JUL") + "   ★";
      photo.style.filter =
        "blur(" + Math.min(14, Math.abs(red) + Math.abs(blue)) + "px)";
    }
    range("Exposure", 0, 10, a, (v) => {
      a = v;
      update();
    });
    range("Contrast", 0, 10, b, (v) => {
      b = v;
      update();
    });
    update();
    test(
      "Fix print",
      () => a === 7 && b === 3,
      () => "Balance both meters before fixing the print.",
      () => {
        p.scrollTop = 0;
        surface.replaceChildren();
        actions.replaceChildren();
        msg.textContent = "";
        brief(
          "Archive drawer",
          "Enter the date two days after publication, day then month.",
          "Use two digits each for day and month.",
        );
        pin(practice ? "1109" : "1607", photo.textContent);
      },
    );
  }
}
