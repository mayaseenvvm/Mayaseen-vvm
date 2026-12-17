/* ===== EDIT YOUR DETAILS HERE ===== */
const LINKS = { github: "", linkedin: "", resume: "" }; // e.g. resume: "resume.pdf"

// Delete anything you have not started learning
const SKILLS = {
  "Programming languages": ["C", "Python", "Java", "JavaScript"],
  "Web development": ["HTML", "CSS", "JavaScript"],
  "CS fundamentals": ["Data Structures and Algorithms", "Object-Oriented Programming", "DBMS", "Computer Networks", "Operating Systems"],
  "Tools and platforms": ["Git and GitHub", "VS Code", "MySQL", "Linux basics"]
};

// [category, title, description, year, proof image, link]
const ACHIEVEMENTS = [
  ["Academic", "Good semester result", "Add your score, subject rank or department recognition.", "[Year]", "", ""],
  ["Programming", "HackerRank challenges", "Add the number of problems solved or a contest you joined.", "[Year]", "", ""],
  ["Project", "Built my portfolio website", "Keep this once you have customised and understood the code.", "[Year]", "", ""],
  ["Technical events", "Workshop or hackathon", "Add the event name and what you did or presented.", "[Year]", "", ""],
  ["Learning", "Online course completed", "Add an NPTEL or other course you finished.", "[Year]", "", ""],
  ["Leadership", "Volunteering or peer learning", "Add a club, event or study session you helped run.", "[Year]", "", ""]
];

// [title, description, technologies, GitHub link, demo link, preview image]
const PROJECTS = [
  ["Personal Portfolio", "A responsive site about my BCA journey.", "HTML, CSS, JavaScript", "", "", ""],
  ["Simple Calculator", "Basic arithmetic with a clean keypad.", "HTML, CSS, JavaScript", "", "", ""],
  ["Student Record System", "Add, search and update student records.", "Python", "", "", ""],
  ["To-Do List", "Add, tick off and delete daily tasks.", "JavaScript", "", "", ""],
  ["Library Management", "Track books, members and loans.", "Python, MySQL", "", "", ""],
  ["Number Guessing Game", "Guess a random number using hints.", "Python", "", "", ""],
  ["Tic-Tac-Toe", "A two-player game with win detection.", "HTML, CSS, JavaScript", "", "", ""]
];

// [title, issuer, date, certificate image]
const CERTIFICATES = ["Programming", "Python", "Web Development", "Database", "Technical Workshop", "Online Course"]
  .map(name => [name + " certificate (sample)", "[Issuing organisation]", "[Completion date]", ""]);

// [activity, what to write]
const ACTIVITIES = ["College workshop", "Technical seminar", "Coding bootcamp", "Hackathon", "Department activity", "Tech fest", "Volunteering", "Peer-learning session"]
  .map(name => [name, "Sample: add the event name, date and your role."]);

/* ===== PAGE CODE ===== */
const $ = id => document.getElementById(id);
const placeholder = text => "data:image/svg+xml," + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="220"><rect width="400" height="220" fill="#B8C1D1"/><text x="200" y="115" text-anchor="middle" font-size="18" fill="#0F1B33">${text}</text></svg>`);
const image = (src, label) => `<img src="${src || placeholder(label)}" alt="${label}">`;
const linkButton = (url, label) => `<button class="btn" data-url="${url}">${label}</button>`;

$("skillList").innerHTML = Object.entries(SKILLS).map(([group, list]) =>
  `<article class="card"><h3>${group}</h3><ul>${list.map(s => `<li>${s} (learning)</li>`).join("")}</ul></article>`).join("");

function showAchievements(filter) {
  $("achievementList").innerHTML = ACHIEVEMENTS.filter(a => filter === "All" || a[0] === filter)
    .map(([cat, title, text, year, img, url]) =>
      `<article class="card"><p class="accent">${cat}, ${year}</p><h3>Sample: ${title}</h3><p>${text}</p>${image(img, "Proof image placeholder")}${linkButton(url, "View proof link")}</article>`).join("");
}
["All", ...ACHIEVEMENTS.map(a => a[0])].forEach((name, i) => {
  const b = document.createElement("button");
  b.className = "btn" + (i ? "" : " on");
  b.textContent = name;
  b.onclick = () => {
    document.querySelectorAll("#filters .btn").forEach(x => x.classList.toggle("on", x === b));
    showAchievements(name);
  };
  $("filters").append(b);
});
showAchievements("All");

$("projectList").innerHTML = PROJECTS.map(([title, text, tech, git, demo, img]) =>
  `<article class="card">${image(img, title + " preview")}<h3>${title}</h3><p>${text}</p><p class="accent">${tech}</p><div class="row">${linkButton(git, "GitHub")}${linkButton(demo, "Live demo")}</div></article>`).join("");

$("certList").innerHTML = CERTIFICATES.map(([title, org, date], i) =>
  `<article class="card"><h3>${title}</h3><p>${org}<br>${date}</p><div class="row"><button class="btn" data-cert="${i}">View certificate</button></div></article>`).join("");

$("activityList").innerHTML = ACTIVITIES.map(([name, text]) => `<li class="card"><h3>${name}</h3><p>${text}</p></li>`).join("");

// Small pop-up message
let timer;
function toast(message) {
  $("toast").textContent = message;
  clearTimeout(timer);
  timer = setTimeout(() => $("toast").textContent = "", 3000);
}

// One click listener handles all the generated buttons
document.addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.link !== undefined || b.dataset.url !== undefined) {
    const url = b.dataset.link ? LINKS[b.dataset.link] : b.dataset.url;
    if (url) window.open(url, "_blank", "noopener");
    else toast("No link yet. Add it in js/script.js");
  }
  if (b.dataset.cert !== undefined) {
    const [title, , , img] = CERTIFICATES[b.dataset.cert];
    $("previewTitle").textContent = title;
    $("previewImg").src = img || placeholder("Add your certificate image");
    $("previewImg").alt = title;
    $("preview").showModal();
  }
});
$("closeBtn").onclick = () => $("preview").close();

// Mobile menu
function setMenu(open) {
  $("links").classList.toggle("open", open);
  $("menuBtn").setAttribute("aria-expanded", open);
}
$("menuBtn").onclick = () => setMenu(!$("links").classList.contains("open"));
$("links").onclick = () => setMenu(false);

// Dark / light mode
$("themeBtn").onclick = () => document.body.classList.toggle("dark");

// Back to top and active navigation link
function onScroll() {
  $("topBtn").style.display = scrollY > 500 ? "block" : "none";
  let current = "home";
  document.querySelectorAll("main section").forEach(s => {
    if (s.getBoundingClientRect().top < innerHeight / 3 && s.id !== "education") current = s.id;
  });
  if (innerHeight + scrollY >= document.body.scrollHeight - 5) current = "contact";
  document.querySelectorAll("#links a").forEach(a => a.classList.toggle("active", a.hash === "#" + current));
}
addEventListener("scroll", onScroll);
onScroll();
$("topBtn").onclick = () => scrollTo({ top: 0, behavior: "smooth" });

// Reveal sections as they scroll into view
if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const observer = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) en.target.classList.add("show");
  }));
  document.querySelectorAll(".reveal").forEach(s => observer.observe(s));
}

// Typing animation
const words = ["learning to code.", "building small projects.", "curious about technology."];
let word = 0, length = 0, step = 1;
function type() {
  length += step;
  $("typed").textContent = words[word].slice(0, length);
  let wait = step > 0 ? 90 : 40;
  if (length === words[word].length) { step = -1; wait = 1500; }
  if (length === 0) { step = 1; word = (word + 1) % words.length; }
  setTimeout(type, wait);
}
type();

// Contact form: check fields, then open the visitor's email app
$("form").onsubmit = e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  let error = "";
  if (Object.values(data).some(v => !v.trim())) error = "Please fill in every field.";
  else if (!/^\S+@\S+\.\S+$/.test(data.email)) error = "Please enter a valid email address.";
  $("status").textContent = error || "Opening your email app. The message is not sent until you press Send there.";
  if (!error) location.href = "mailto:mayaseen77@gmail.com?subject=" + encodeURIComponent(data.subject) +
    "&body=" + encodeURIComponent(data.message + "\n\nFrom: " + data.name + " (" + data.email + ")");
};

// Comic "POW!" wherever a button or link is clicked
const SOUNDS = ["POW!", "BAM!", "ZAP!", "WOW!", "BOOM!"];
document.addEventListener("click", e => {
  if (e.target.closest("#game") || !e.target.closest("button, a") || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const pop = document.createElement("span");
  pop.className = "burst";
  pop.textContent = SOUNDS[Math.floor(Math.random() * SOUNDS.length)];
  pop.style.left = e.clientX + "px";
  pop.style.top = e.clientY + "px";
  document.body.append(pop);
  setTimeout(() => pop.remove(), 700);
});


// Road with moving vehicles. Each lane is [css class, vehicle emojis]
const LANES = [
  ["sky", ["✈️", "🚁", "🛩️", "🚀", "🛸", "🎈", "🪂"]],
  ["", ["🚗", "🚓", "🚑", "🚒", "🚌", "🚕", "🚙", "🏎️", "🚐", "🛻"]],
  ["", ["🚚", "🚛", "🚜", "🚎", "🏍️", "🛵", "🛺", "🚲", "🛴"]],
  ["rail", ["🚂", "🚃", "🚃", "🚄", "🚅", "🚈", "🚝", "🚋"]],
  ["water", ["🚢", "⛵", "🚤", "🛥️", "⛴️", "🛶"]]
];
const traffic = LANES.map(([type, icons]) =>
  `<div class="road ${type}" aria-hidden="true">${icons.map((icon, i) =>
    `<span style="left:${i * 100 / icons.length}%;animation-delay:${-i * 24 / icons.length}s" class="${["🚓", "🚑", "🚒"].includes(icon) ? "siren" : ""}">${icon}</span>`).join("")}</div>`).join("");
document.querySelector("footer").insertAdjacentHTML("beforebegin", traffic);

// Traffic signals: green, yellow, red, then repeat
document.querySelectorAll(".road:not(.sky):not(.water)").forEach(lane =>
  lane.insertAdjacentHTML("beforeend", '<div class="signal"><b></b><b></b><b></b></div>'));
const SIGNAL = [["green", 6000], ["yellow", 2000], ["red", 4000]];
let phase = 0;
function changeSignal() {
  const [colour, time] = SIGNAL[phase];
  document.body.dataset.signal = colour;
  phase = (phase + 1) % SIGNAL.length;
  setTimeout(changeSignal, time);
}
changeSignal();

// Cartoon vehicles drawn with SVG (they all face left, the way they travel)
const box = (x, y, w, h, fill, r = 6) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const path = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
const eye = (x, y) => `<circle cx="${x}" cy="${y}" r="5" fill="#fff"/><circle cx="${x - 2}" cy="${y}" r="2" fill="#111"/>`;
const wheel = (x, r = 8) => `<g class="wheel"><circle cx="${x}" cy="50" r="${r}" fill="#222"/><path d="M${x - r + 3} 50h${2 * r - 6}M${x} ${53 - r}v${2 * r - 6}" stroke="#fff"/></g>`;
const smile = (x, y) => `<path d="M${x} ${y}q6 6 12 0" fill="none"/>`;
const SHAPES = {
  car: c => path("M4 48V34q2-6 16-8l12-14h34l14 14q16 2 16 12v10Z", c) + box(32, 17, 32, 13, "#cfefff") + eye(40, 23) + eye(54, 23) + smile(8, 38) + wheel(24) + wheel(76),
  bus: c => box(4, 8, 92, 40, c, 10) + [14, 34, 54, 74].map(x => box(x, 15, 15, 14, "#cfefff", 3)).join("") + eye(18, 22) + eye(25, 22) + smile(8, 36) + wheel(24) + wheel(76),
  truck: c => box(38, 8, 58, 40, c, 4) + path("M4 48V30l10-14h22v32Z", c) + eye(17, 26) + eye(29, 26) + smile(12, 37) + wheel(20) + wheel(62) + wheel(82),
  bike: c => path("M24 50l16-22h24l12 22M40 28l10 22h-26M64 28l-6-14h-10", "none") + box(36, 22, 34, 9, c, 4) + eye(48, 13) + wheel(24, 9) + wheel(76, 9),
  train: c => box(6, 12, 88, 36, c, 14) + box(20, 2, 10, 12, "#555", 2) + [38, 56, 74].map(x => box(x, 19, 13, 13, "#cfefff", 3)).join("") + eye(17, 25) + eye(28, 25) + smile(15, 37) + wheel(22, 7) + wheel(44, 7) + wheel(66, 7) + wheel(84, 7),
  plane: c => path("M8 32q0-12 18-12h50l12-16h8l-4 28q-4 12-22 12H26q-18 0-18-12Z", c) + path("M40 34h22L76 56H62Z", "#cfefff") + eye(24, 28) + eye(36, 28) + smile(16, 36),
  heli: c => box(10, 18, 52, 30, c, 15) + box(58, 26, 36, 8, c, 3) + path("M36 18V8M8 8h58M20 56h40M28 48v8M50 48v8M94 20v20", "none") + eye(24, 29) + eye(36, 29) + smile(20, 38),
  rocket: c => path("M6 30q20-22 66-16v32Q26 52 6 30Z", c) + path("M62 14l20-10v18ZM62 46l20 10V38Z", "#ffd21f") + path("M74 22l22 8-22 8Z", "#ff7a1a") + eye(32, 27) + eye(46, 27) + smile(28, 36),
  ufo: c => path("M30 28q2-22 20-22t20 22Z", "#cfefff") + `<ellipse cx="50" cy="36" rx="46" ry="14" fill="${c}"/>` + eye(44, 19) + eye(57, 19) + [22, 50, 78].map(x => box(x - 4, 34, 8, 8, "#ffd21f", 4)).join(""),
  balloon: c => `<ellipse cx="50" cy="23" rx="24" ry="22" fill="${c}"/>` + path("M34 38l10 12M66 38L56 50", "none") + box(42, 48, 16, 11, "#b9793f", 3) + eye(43, 20) + eye(57, 20) + smile(44, 30),
  boat: c => box(36, 10, 34, 24, "#fff") + box(56, 2, 9, 12, "#D62828", 2) + path("M4 32h92L82 56H20Z", c) + eye(46, 21) + eye(59, 21) + smile(30, 42),
  sail: c => path("M50 4v36H16ZM55 10l28 30H55Z", "#fff") + path("M8 42h84L76 56H24Z", c) + eye(36, 30) + eye(46, 30)
};
// emoji: [shape, colour]
const CARTOONS = {
  "✈️": ["plane", "#e8eefc"], "🚁": ["heli", "#D62828"], "🛩️": ["plane", "#ffd21f"], "🚀": ["rocket", "#e8eefc"], "🛸": ["ufo", "#8b5cf6"], "🎈": ["balloon", "#D62828"], "🪂": ["balloon", "#22b8a0"],
  "🚗": ["car", "#D62828"], "🚓": ["car", "#1D4ED8"], "🚑": ["bus", "#fff"], "🚒": ["truck", "#D62828"], "🚌": ["bus", "#ffc21f"], "🚕": ["car", "#ffd21f"], "🚙": ["car", "#1D4ED8"], "🏎️": ["car", "#ff5c1f"], "🚐": ["bus", "#22b8a0"], "🛻": ["truck", "#8b5cf6"],
  "🚚": ["truck", "#1D4ED8"], "🚛": ["truck", "#22a34a"], "🚜": ["truck", "#4caf2f"], "🚎": ["bus", "#1D4ED8"], "🏍️": ["bike", "#D62828"], "🛵": ["bike", "#22b8a0"], "🛺": ["car", "#ffc21f"], "🚲": ["bike", "#1D4ED8"], "🛴": ["bike", "#ff5da2"],
  "🚂": ["train", "#D62828"], "🚃": ["train", "#22a34a"], "🚄": ["train", "#e8eefc"], "🚅": ["train", "#1D4ED8"], "🚈": ["train", "#ffc21f"], "🚝": ["train", "#8b5cf6"], "🚋": ["train", "#22b8a0"],
  "🚢": ["boat", "#D62828"], "⛵": ["sail", "#D62828"], "🚤": ["boat", "#ffc21f"], "🛥️": ["boat", "#e8eefc"], "⛴️": ["boat", "#22a34a"], "🛶": ["sail", "#b9793f"]
};
document.querySelectorAll(".road span").forEach(span => {
  const [shape, colour] = CARTOONS[span.textContent];
  span.innerHTML = `<svg viewBox="0 0 100 62" width="78" height="48" stroke="#111" stroke-width="2.5" stroke-linejoin="round">${SHAPES[shape](colour)}</svg>`;
});

// Game: Squash the Bug
$("contact").insertAdjacentHTML("beforebegin", `<section id="game">
  <h2>Squash the bug</h2>
  <p>Tap as many bugs as you can in 20 seconds.</p>
  <div class="card">
    <p>Score: <b id="score">0</b> | Time: <b id="time">20</b> | Best: <b id="best">0</b></p>
    <div id="arena"><button id="bug" aria-label="Squash the bug" hidden>🐛</button></div>
    <p id="gameMsg" role="status">Your code is full of bugs. Help!</p>
    <button class="btn" id="startBtn">Start game</button>
  </div>
</section>`);
$("links").querySelector('[href="#contact"]').insertAdjacentHTML("beforebegin", '<a href="#game">Game</a>');

const JOKES = ["Squashed!", "It was a feature!", "Semicolon saved!", "Works on my machine!", "Bye bye, bug!"];
let score = 0, seconds = 0, best = 0, clock, hop;
function moveBug() {
  $("bug").style.left = Math.random() * 85 + "%";
  $("bug").style.top = Math.random() * 75 + "%";
  clearInterval(hop);
  hop = setInterval(moveBug, Math.max(500, 1200 - score * 40)); // gets faster
}
function endGame() {
  clearInterval(clock);
  clearInterval(hop);
  $("bug").hidden = true;
  $("startBtn").disabled = false;
  best = Math.max(best, score);
  $("best").textContent = best;
  const verdict = score < 5 ? "The bugs are winning 😅" : score < 15 ? "Nice debugging! 😎" : "Bug-hunting legend! 🏆";
  $("gameMsg").textContent = `${verdict} You squashed ${score}.`;
}
$("startBtn").onclick = () => {
  score = 0;
  seconds = 20;
  $("score").textContent = score;
  $("time").textContent = seconds;
  $("startBtn").disabled = true;
  $("bug").hidden = false;
  $("gameMsg").textContent = "Go!";
  moveBug();
  clock = setInterval(() => {
    $("time").textContent = --seconds;
    if (seconds === 0) endGame();
  }, 1000);
};
$("bug").onclick = () => {
  $("score").textContent = ++score;
  $("gameMsg").textContent = JOKES[score % JOKES.length];
  moveBug();
};

// Game: Road Rush (change lanes to avoid oncoming traffic)
const picture = (shape, colour) => `<svg viewBox="0 0 100 62" stroke="#111" stroke-width="2.5" stroke-linejoin="round">${SHAPES[shape](colour)}</svg>`;
$("contact").insertAdjacentHTML("beforebegin", `<section id="drive">
  <h2>Road rush</h2>
  <p>Dodge the traffic. Use the Up and Down arrow keys or the buttons.</p>
  <div class="card drivebox">
    <p>Score: <b id="driveScore">0</b></p>
    <div id="track"><div id="player" class="racer">${picture("car", "#D62828")}</div></div>
    <p id="driveMsg" role="status">Your red car faces right. Ready?</p>
    <div class="row"><button class="btn" id="upBtn">▲ Up</button><button class="btn" id="downBtn">▼ Down</button><button class="btn" id="driveBtn">Start driving</button></div>
  </div>
</section>`);
$("links").querySelector('[href="#contact"]').insertAdjacentHTML("beforebegin", '<a href="#drive">Drive</a>');

const TRAFFIC = [["bus", "#ffc21f"], ["truck", "#1D4ED8"], ["car", "#22a34a"], ["bike", "#8b5cf6"]];
let lane = 1, enemy = null, points = 0, loop = null;
function steer(change) {
  lane = Math.min(2, Math.max(0, lane + change));
  $("player").style.top = lane * 70 + 10 + "px";
}
function newEnemy() {
  const [shape, colour] = TRAFFIC[Math.floor(Math.random() * TRAFFIC.length)];
  const el = document.createElement("div");
  el.className = "racer";
  el.innerHTML = picture(shape, colour);
  $("track").append(el);
  enemy = { el, x: 100, lane: Math.floor(Math.random() * 3) };
  el.style.top = enemy.lane * 70 + 10 + "px";
  el.style.left = "100%";
}
function tick() {
  enemy.x -= Math.min(4.5, 1.2 + points * 0.1); // speeds up as you score
  enemy.el.style.left = enemy.x + "%";
  const a = $("player").getBoundingClientRect(), b = enemy.el.getBoundingClientRect();
  if (enemy.lane === lane && b.left < a.right - 8 && b.right > a.left + 8) {
    clearInterval(loop);
    loop = null;
    $("driveMsg").textContent = `CRASH! 💥 You passed ${points} vehicles. Your driving licence is crying.`;
    $("driveBtn").disabled = false;
  } else if (enemy.x < -20) {
    enemy.el.remove();
    $("driveScore").textContent = ++points;
    newEnemy();
  }
}
$("driveBtn").onclick = () => {
  if (enemy) enemy.el.remove();
  points = 0;
  $("driveScore").textContent = 0;
  $("driveMsg").textContent = "Vroom! Go!";
  $("driveBtn").disabled = true;
  newEnemy();
  loop = setInterval(tick, 30);
};
$("upBtn").onclick = () => steer(-1);
$("downBtn").onclick = () => steer(1);
addEventListener("keydown", e => {
  if (!loop || (e.key !== "ArrowUp" && e.key !== "ArrowDown")) return;
  e.preventDefault();
  steer(e.key === "ArrowUp" ? -1 : 1);
});
steer(0);


// "Hello! Welcome" drops in on the first screen
let letterCount = 0;
$("home").insertAdjacentHTML("beforebegin", `<p id="hello" aria-label="Hello! Welcome">${"Hello! Welcome".split("").map(ch =>
  `<span aria-hidden="true" style="animation-delay:${letterCount++ * 0.08}s">${ch === " " ? "&nbsp;" : ch}</span>`).join("")} <span id="hand" aria-hidden="true"></span></p>`);

// Cartoon waving hand: four fingers and a thumb as thick rounded lines
const FINGERS = [["M38 70L30 30", 14], ["M50 66L48 18", 15], ["M62 68L66 23", 14], ["M72 74L82 40", 12], ["M38 90L15 65", 15], ["M50 76L60 88", 36]];
const stroke = (colour, extra) => FINGERS.map(([d, w]) => `<path d="${d}" stroke="${colour}" stroke-width="${w + extra}"/>`).join("");
$("hand").innerHTML = `<svg viewBox="0 0 100 132" fill="none" stroke-linecap="round">
  ${stroke("#5b2e1a", 6)}${stroke("#f2b48c", 0)}
  <path d="M41 77q14 4 17 20M46 72q10-4 24 3" stroke="#c97f5b" stroke-width="2.5"/>
  <path d="M29 32l3 14M48 22v15M65 27l-2 13" stroke="#ffd9bd" stroke-width="4"/>
  <path d="M34 99h36v15H34z" fill="#fff" stroke="#111" stroke-width="3"/>
  <path d="M30 113h44l4 17H26z" fill="#1D4ED8" stroke="#111" stroke-width="3"/>
</svg>`;

// Road Rush: choose your vehicle, plus more traffic
SHAPES.auto = c => path("M8 48V32l14-22h58q14 4 12 38Z", c) + path("M24 16h22v16H14Z", "#cfefff") + box(54, 16, 26, 22, "#333", 4) + eye(28, 24) + eye(39, 24) + smile(16, 37) + wheel(24) + wheel(76);
const RIDES = {
  "Bike": ["bike", "#D62828"], "Car": ["car", "#D62828"], "Auto-rickshaw": ["auto", "#ffc21f"],
  "Bus": ["bus", "#D62828"], "Truck": ["truck", "#D62828"], "Police car": ["car", "#1D4ED8"], "Ambulance": ["bus", "#fff"]
};
TRAFFIC.push(["auto", "#ffc21f"], ["bike", "#1D4ED8"], ["bus", "#fff"], ["car", "#ff5da2"], ["truck", "#22a34a"]);
$("track").insertAdjacentHTML("beforebegin", `<label>Choose your ride <select id="ride">${Object.keys(RIDES).map(n => `<option>${n}</option>`).join("")}</select></label>`);
function setRide() {
  $("player").innerHTML = picture(...RIDES[$("ride").value]);
  $("driveMsg").textContent = `Your ${$("ride").value.toLowerCase()} is ready. ${loop ? "Keep driving!" : "Start driving!"}`;
}
$("ride").onchange = () => { setRide(); $("ride").blur(); }; // blur so arrow keys steer
setRide();

// Keep both games together in the Game section
const driveBlock = document.createElement("div");
driveBlock.id = "drive";
driveBlock.append(...$("drive").childNodes);
$("drive").remove();
$("game").append(driveBlock);
$("links").querySelector('[href="#drive"]').remove();
$("game").querySelector("h2").textContent = "Games";
driveBlock.querySelector("h2").outerHTML = "<h3>Road rush</h3>";
$("game").querySelector("p").insertAdjacentHTML("beforebegin", "<h3>Squash the bug</h3>");

// BOOM where a bug is squashed
$("bug").addEventListener("click", e => {
  const r = e.target.getBoundingClientRect();
  const boom = document.createElement("span");
  boom.className = "burst";
  boom.textContent = "BOOM! 💥";
  boom.style.left = (e.clientX || r.left) + "px";
  boom.style.top = (e.clientY || r.top) + "px";
  document.body.append(boom);
  setTimeout(() => boom.remove(), 700);
});
