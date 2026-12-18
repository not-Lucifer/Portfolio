// ─────────────────────────────────────────────────────────────
//  Everything on the site comes from this file.
//  Edit, then run `node build.mjs` (Netlify runs it for you).
//  Anything set to null is hidden on the page, never faked.
// ─────────────────────────────────────────────────────────────

import cpData from "./cp.json" with { type: "json" };

const LEVELS = {
  Advanced: ["Dynamic Programming", "Divide and Conquer", "Backtracking", "Trie", "Segment Tree", "Binary Indexed Tree", "Union-Find", "Quickselect", "Ordered Set"],
  Intermediate: ["HashMap and Set", "Binary Search", "Math", "Greedy Algorithms", "Bit Manipulation", "Trees", "Binary Tree", "Recursion", "DFS", "BFS", "Design", "Brainteaser"],
  Fundamental: ["Arrays", "String", "Sorting", "Two Pointers", "Matrix", "Simulation", "Enumeration", "Linked Lists", "Queue and Stacks"],
};
function groupTopics(counts, minShown) {
  const known = new Set(Object.values(LEVELS).flat());
  const unknown = Object.keys(counts).filter((t) => !known.has(t));
  if (unknown.length) console.warn(`! topics with no level yet (add them to LEVELS in content.js): ${unknown.join(", ")}`);
  return Object.entries(LEVELS).map(([level, names]) => {
    const all = names.filter((n) => counts[n]).map((n) => [n, counts[n]]).sort((x, y) => y[1] - x[1]);
    return { level, items: all.filter(([, c]) => c >= minShown), more: all.filter(([, c]) => c < minShown) };
  });
}

export default {
  site: {
    url: "https://aman0singh-portfolio.netlify.app", // change if you move to a custom domain
    title: "Aman Singh · games & software",
    description:
      "Aman Singh, CSE student at ABES Engineering College (2028). I build software in C++ and Python, and games in Unity. Two of them are playable here.",
  },

  person: {
    name: ["AMAN", "SINGH"],
    alias: "Lucifer",
    location: "GHAZIABAD, INDIA",
    coords: "28.67° N, 77.45° E",
    timeZone: "Asia/Kolkata",
    tagline: ["building games & software,", "one project at a time."],
    avatar: { src: "img/avatar.webp", alt: "Aman's avatar: a chibi character with messy black hair and a black hoodie", note: "a.k.a. Lucifer" },
    polaroid: { src: "img/haunted-house-level2.webp", alt: "Haunted House, level 2: a gargoyle's red vision cone sweeps a purple bedroom while the player sneaks past", caption: "haunted house, level 2" },
    intro: {
      before: "I'm a CSE student who builds software in C++ and Python, and ",
      underline: "games in Unity",
      after: ".",
    },
    currentlyInto: [
      { label: "GAMES", dot: "blue" },
      { label: "CODE", dot: "ink" },
      { label: "UNITY", dot: "yolk" },
      { label: "C++", dot: "red" },
    ],
    alsoInto: ["VALORANT, AMVS", "AND ", { blue: "100 DAYS" }, " OF LEETCODE"],
    education: "B.Tech CSE · ABES Engineering College (AKTU) · 2028",
    lookingFor: "SDE internships now. Indie game dev later.",
  },

  links: {
    email: "amansingh.makemeup@gmail.com",
    github: "https://github.com/not-Lucifer",
    linkedin: "https://www.linkedin.com/in/thc-aman-singh/",
    leetcode: "https://leetcode.com/u/not_lucy_13/",
    codechef: "https://www.codechef.com/users/lucifer_609",
    resume: "/aman-singh-resume.pdf", // the PDF lives in site/
  },

  // ── Projects, in slide order ───────────────────────────────
  projects: [
    {
      id: "gamestash",
      accent: "red",
      title: ["GAME", "STASH"],
      tagline: "never miss a free game.",
      summary:
        "A Windows desktop app that tracks live free-game giveaways across Steam, Epic, GOG, Ubisoft, EA, Itch.io and more, and keeps a stash of the ones you've claimed.",
      category: "DESKTOP APP / C++",
      stack: ["C++", "WebView2", "SQLite", "CMake + vcpkg"],
      badge: "AI-assisted",
      statement: ["FREE GAMES ARE GREAT.", "MISSING THEM ISN'T."],
      repo: "https://github.com/not-Lucifer/GameStash-Free-Game-Tracker",
      cta: { label: "VIEW ON GITHUB", href: "https://github.com/not-Lucifer/GameStash-Free-Game-Tracker/releases" },
      blueprint: [
        { key: "UI", value: "WebView2" },
        { key: "CORE", value: "C++ · cpp-httplib · nlohmann-json" },
        { key: "DATA", value: "SQLite, on your machine" },
        { key: "FEED", value: "GamerPower API" },
        { key: "SHIP", value: "Inno Setup + GitHub Releases" },
      ],
      screenshots: [
        { src: "img/gamestash-free-now.webp", label: "FREE NOW", alt: "GameStash's Free now tab: a spotlight on the giveaway ending soonest, store filters with counts, and a grid of free games" },
        { src: "img/gamestash-my-stash.webp", label: "MY STASH", alt: "GameStash's My stash tab: 12 claimed games worth Rs. 10,512 at list price, each with a button to open its store" },
        { src: "img/gamestash-profile.webp", label: "PROFILE", alt: "GameStash's profile page: games stashed, money saved, a per-store breakdown and an editable bio" },
      ],
    },
    {
      id: "rag-qa",
      accent: "blue",
      title: ["ACADEMIC", "RAG QA"],
      tagline: "answers that cite the page.",
      summary:
        "Ask questions about your own study PDFs. Every answer cites the file and page, and questions your notes can't answer are refused before the LLM is ever called.",
      category: "AI / RETRIEVAL-AUGMENTED GENERATION",
      // Shown under the stack, linking to the internship certificate on /certificates/.
      context: { text: "my HCLTech × NASSCOM internship project, 2026", href: "/certificates/hcltech-nasscom-internship-rag.pdf" },
      stack: ["Python", "FastAPI", "LangChain", "ChromaDB", "Streamlit"],
      badge: "AI-assisted",
      statement: ["SEARCHING NOTES IS SLOW.", "ASKING THEM IS FASTER."],
      repo: "https://github.com/not-Lucifer/RAG-based-Question-Answering-System",
      // Hosted on Render's free plan, which sleeps when idle, so the first visit can take about a minute.
      live: "https://rag-based-question-answering-system-fvmr.onrender.com",
      liveNote: "free server: the first load can take a minute",
      cta: { label: "TRY THE LIVE DEMO", href: "https://rag-based-question-answering-system-fvmr.onrender.com" },
      // Replayed from a real session on the live demo (26 Nov 2026), trimmed for length.
      chat: {
        question: "What is 3NF?",
        answer: [
          "A relation is in Third Normal Form (3NF) if it is already in Second Normal Form ",
          { cite: 1 },
          { cite: 2 },
          " and no non-prime attribute is transitively dependent on a candidate key ",
          { cite: 2 },
          ".",
        ],
        source: { file: "DBMS_Notes.pdf", page: "2", relevance: "0.79", n: 2 },
        status: "LLM: gemini-3.1-flash-lite · retrieval: mmr",
      },
      pipeline: ["UPLOAD", "CHUNK", "EMBED", "RETRIEVE", "ANSWER"],
      details: "Similarity, MMR or hybrid (BM25 + vector) retrieval, an optional cross-encoder reranker, Gemini, OpenAI or local LLaMA. Evaluated with Hit@k, MRR and LLM-judged faithfulness.",
      screenshot: "img/rag/cited-answer.webp", // the live demo answering "What is 3NF?" (new UI)
    },
    {
      id: "fitvision",
      accent: "lime",
      title: ["FIT", "VISION"],
      tagline: "counts the reps for you.",
      summary:
        "A real-time webcam trainer: MediaPipe pose detection, rep counting for five exercises, and spoken coaching from an LLM. Built by a team of five.",
      category: "TEAM PROJECT / COMPUTER VISION",
      stack: ["Python", "MediaPipe", "Streamlit", "Groq", "Text-to-speech"],
      badge: "Team project",
      myPart: ["my part: worked on", "the UI + the documentation"],
      exercises: ["SQUAT", "PUSH-UP", "LUNGES", "BICEPS CURL", "SHOULDER PRESS"],
      statement: ["COUNTING REPS IS BORING.", "THE WEBCAM DOESN'T MIND."],
      repo: "https://github.com/not-Lucifer/FitVision-Mini-Project",
      // Deployed on Streamlit Community Cloud, which sleeps idle apps; it also needs camera access.
      live: "https://gymcoach8.streamlit.app/",
      liveNote: "free server: may take a minute to wake · needs a webcam",
      cta: { label: "TRY THE LIVE APP", href: "https://gymcoach8.streamlit.app/" },
      screenshot: "img/fitvision.webp", // the live app's workout screen (signed in as a preview user)
    },
    {
      id: "haunted-house",
      accent: "magenta",
      title: ["HAUNTED", "HOUSE"],
      tagline: "don't let them see you.",
      summary:
        "A 3D isometric stealth game. Sneak past patrolling ghosts and watchful gargoyles to reach the exit. Get spotted and the level restarts.",
      category: "3D STEALTH GAME / UNITY 6",
      stack: ["Unity 6", "C#", "URP", "Cinemachine", "Input System"],
      badge: "Tutorial + my additions",
      additions: "added: a second level, level progression, footstep audio",
      howItWorks: "Enemies see you through a trigger vision cone, then a raycast checks the line of sight.",
      controls: [{ keys: ["W", "A", "S", "D"], does: "move" }],
      statement: ["GHOSTS PATROL.", "YOU TIPTOE."],
      repo: "https://github.com/not-Lucifer/Haunted-House",
      play: {
        // Unity Play's game frame (the player without the page around it). Overrides the self-hosted build.
        embed: "https://play-prod.struckd.com/api/v1/games/game/7e52970d-9ecd-4dbd-9a49-3eefb72661fd/build/latest/frame",
        page: "https://play.unity.com/en/games/7e52970d-9ecd-4dbd-9a49-3eefb72661fd/haunted-house",
        aspect: "16 / 9",
      },
      screenshot: "img/haunted-house-level2.webp",
    },
    {
      id: "kitchen-chaos",
      accent: "yolk",
      title: ["KITCHEN", "CHAOS"],
      tagline: "orders up!",
      summary:
        "An Overcooked-style kitchen game: chop, fry, plate and deliver orders. Event-driven code, ScriptableObject recipes, rebindable keys, and a full menu, pause and game-over flow.",
      category: "ARCADE COOKING GAME / UNITY",
      stack: ["Unity", "C#", "ScriptableObjects", "Input System"],
      badge: "From Code Monkey's course",
      additions: "followed the course to the end, shipped v0.1.0",
      controls: [
        { keys: ["W", "A", "S", "D"], does: "move" },
        { keys: ["E"], does: "interact" },
        { keys: ["F"], does: "cut" },
        { keys: ["ESC"], does: "pause" },
      ],
      statement: ["THE ORDERS KEEP COMING.", "THE PAN KEEPS BURNING."],
      repo: "https://github.com/not-Lucifer/Kitchen-Chaos",
      play: {
        // Unity Play's game frame, like Haunted House. Overrides the self-hosted build.
        embed: "https://play-prod.struckd.com/api/v1/games/game/b3080f64-4f1a-4d4f-ad74-fbd22210822d/build/latest/frame",
        page: "https://play.unity.com/en/games/b3080f64-4f1a-4d4f-ad74-fbd22210822d/kitchen-chaos",
        aspect: "16 / 9",
      },
      screenshot: "img/kitchen-chaos.webp",
    },
    {
      id: "lucky-dice",
      accent: "red",
      title: ["LUCKY", "DICE"],
      tagline: "roll for damage.",
      summary:
        "A top-down casino survival game made for the Official 2026 Unity Game Jam (theme: Lucky Number). Your weapon is a die: the number you roll multiplies your damage, and the Lucky Number changes every 60 seconds.",
      category: "GAME JAM / 2D TOP-DOWN / UNITY 6",
      stack: ["Unity 6", "C#", "2D", "WebGL"],
      badge: "AI-assisted",
      additions: "7-day jam entry. the idea, rules and playtesting are mine; the C# was written with Claude Code",
      controls: [
        { keys: ["W", "A", "S", "D"], does: "move" },
        { keys: ["CLICK"], does: "shoot" },
        { keys: ["E"], does: "roll" },
        { keys: ["B"], does: "shop" },
      ],
      statement: ["ROLL THE DIE.", "PRAY FOR SEVENS."],
      repo: null, // no public source repo yet
      play: {
        // itch.io's official HTML embed (Distribute → Embed game).
        embed: "https://itch.io/embed-upload/20458636?color=151515",
        page: "https://hyperiso.itch.io/lucky-dice",
        aspect: "16 / 9",
      },
      screenshot: "img/lucky-dice.webp", // a screenshot from the itch.io page (intro cutscene)
    },
    {
      id: "sprite-flight",
      accent: "blue",
      title: ["SPRITE", "FLIGHT"],
      tagline: "dodge the rocks.",
      summary:
        "A 2D space dodger. Aim with the mouse, hold to thrust, and stay clear of the drifting, spinning asteroids. The score climbs every second you survive, and your best run is saved as a high score.",
      category: "2D ARCADE GAME / UNITY 6",
      stack: ["Unity 6", "C#", "Rigidbody 2D", "UI Toolkit", "Input System"],
      badge: "Tutorial + my additions",
      additions: "my first 2D game. added: a high score that's saved between runs",
      controls: [
        { keys: ["MOUSE"], does: "aim" },
        { keys: ["CLICK"], does: "hold to thrust" },
      ],
      statement: ["SPACE IS EMPTY.", "EXCEPT FOR THE ROCKS."],
      repo: "https://github.com/not-Lucifer/Sprite-Flight",
      play: {
        // Unity Play's game frame, like Haunted House.
        embed: "https://play-prod.struckd.com/api/v1/games/game/994415c0-fad5-49fc-b020-98a4d5e00708/build/latest/frame",
        page: "https://play.unity.com/en/games/994415c0-fad5-49fc-b020-98a4d5e00708/sprite-flight",
        aspect: "16 / 9",
      },
      screenshot: "img/sprite-flight.webp", // Unity Play's thumbnail
    },
  ],

  firstProject: {
    name: "Roll-a-Ball",
    note: "where it started: my first Unity project",
    repo: "https://github.com/not-Lucifer/Roll-A-Ball",
  },

  // ── Competitive programming ───────────────────────────
  // Numbers come from cp.json. Refresh it with `node update-cp.mjs` (reads your Codolio profile).
  cp: {
    source: cpData.source,
    lastUpdated: cpData.lastUpdated,
    leetcode: {
      ...cpData.leetcode,
      topPercent: 58, // from the LeetCode profile itself: global rank 511,564 of 888,637
      language: "C++",
    },
    codechef: { ...cpData.codechef, division: "Div 4" },
    hackerrank: cpData.hackerrank,
    // Grouped the way LeetCode's own skills panel groups them. Topics under minShown are listed, not drawn.
    topics: groupTopics(cpData.leetcode.topics, 4),
  },

  // ── How I work with AI ────────────────────────────────────
  ai: {
    steps: [
      ["Idea", "pick something worth building"],
      ["Specify", "write down what it must do"],
      ["Generate with AI", "Claude & Claude Code draft it"],
      ["Review & understand", "read it until I can explain it"],
      ["Test & debug", "break it, fix it, again"],
      ["Ship", "release, installer, README"],
    ],
    myPart: [
      "choosing what to build",
      "writing clear requirements",
      "reviewing and testing every change",
      "fixing the bugs",
      "knowing the architecture well enough to explain it",
    ],
    canExplain: [
      {
        project: "GameStash",
        points: [
          "how the C++ core and the WebView2 UI talk to each other",
          "why the data lives in local SQLite and not a server",
          "how giveaways come in from the GamerPower API",
          "how update alerts read GitHub Releases",
        ],
      },
      {
        project: "RAG QA",
        points: [
          "ingestion: PDF → chunks that keep file + page",
          "embeddings in ChromaDB, and similarity vs MMR vs hybrid BM25",
          "how out-of-scope questions get refused before the LLM",
          "what Hit@k, MRR and faithfulness actually measure",
        ],
      },
      {
        project: "FitVision UI",
        points: ["what I changed in the default Streamlit UI, and why"],
      },
    ],
  },

  // ── Toolbox, certificates, after hours ────────────────────
  skills: [
    { group: "Languages", items: ["C", "C++", "C#", "Python", "HTML", "CSS"] },
    { group: "Game dev", items: ["Unity", "C# scripting", "URP", "Cinemachine", "Input System", "UI Toolkit", "ScriptableObjects"] },
    { group: "Backend / AI", items: ["FastAPI", "LangChain", "ChromaDB", "SQLite", "Streamlit", "MediaPipe (team)"] },
    { group: "Problem solving", items: ["Data Structures & Algorithms in C++"] },
    { group: "Networking", items: ["Network protocols", "Cisco Packet Tracer"] },
    { group: "Tools", items: ["Git / GitHub", "VS Code", "Unity Editor", "Claude / Claude Code"] },
  ],
  // Experience card under the skill cards in the toolbox slide. Describe it exactly as it was: this was a
  // NASSCOM FutureSkills Prime internship arranged through ABES, not a job at HCLTech.
  experience: [
    {
      role: "Intern",
      org: "HCLTech × NASSCOM FutureSkills Prime",
      dates: "Sep – Nov 2026",
      where: "on campus at ABES + HCL CareerShaper self-paced course",
      what: "Built an academic question-answering system using RAG. An HCLTech mentor reviewed the project.",
      project: "#rag-qa",
      certificate: "/certificates/hcltech-nasscom-internship-rag.pdf",
    },
  ],
  // Listed on /certificates/ (each opens its PDF from site/certificates/). The main page shows only a small folder.
  certifications: [
    { name: "2D Beginner Game: Sprite Flight", issuer: "Unity Learn", date: "2026-11-26", length: "4h 30m course", file: "unity-2d-sprite-flight.pdf", course: "https://learn.unity.com/course/2d-beginner-game-sprite-flight" },
    { name: "Internship: Academic Question Answering System Using RAG", issuer: "HCLTech × NASSCOM", date: "2026-11-22", note: "2 Sep – 30 Nov 2026, FutureSkills Prime, via ABES", file: "hcltech-nasscom-internship-rag.pdf" },
    { name: "Exploratory Data Analysis (Assessment)", issuer: "NASSCOM FutureSkills Prime", date: "2026-10-29", note: "Gold · 92%, IT-ITeS Sector Skills Council", file: "nasscom-eda-assessment-gold.pdf" },
    { name: "3D Stealth Game: Haunted House", issuer: "Unity Learn", date: "2026-10-18", length: "4h course", file: "unity-3d-stealth-game-haunted-house.pdf", course: "https://learn.unity.com/course/3d-stealth-game-haunted-house" },
    { name: "Exploratory Data Analysis", issuer: "NASSCOM FutureSkills Prime", date: "2026-10-16", note: "IT-ITeS Sector Skills Council", file: "nasscom-exploratory-data-analysis.pdf" },
    { name: "3D Beginner Game: Roll-a-Ball", issuer: "Unity Learn", date: "2026-06-20", length: "2h 50m course", file: "unity-roll-a-ball.pdf", course: "https://learn.unity.com/course/roll-a-ball" },
    { name: "Python Essentials 2", issuer: "Cisco Networking Academy", date: "2026-02-13", note: "with Python Institute, via ABES", file: "cisco-python-essentials-2.pdf" },
    { name: "Networking Basics", issuer: "Cisco Networking Academy", date: "2026-02-11", note: "via ABES Engineering College", file: "cisco-networking-basics.pdf" },
    { name: "Python Essentials 1", issuer: "Cisco Networking Academy", date: "2026-02-06", note: "with Python Institute, via ABES", file: "cisco-python-essentials-1.pdf" },
    { name: "Getting Started with Cisco Packet Tracer", issuer: "Cisco Networking Academy", date: "2025-10-30", note: "via ABES Engineering College", file: "cisco-packet-tracer.pdf" },
  ],
  // Tiles in the Hackathons & game jams section of the main page, newest first. A tile shows only the name + any
  // achievement; clicking it opens the rest. kind is "Hackathon" (uses `problem`) or "Game jam" (uses `theme`).
  // Any field set to null (or left out) is hidden, never faked.
  hackathons: [
    {
      name: "India Runs on Voice",
      kind: "Hackathon",
      organizer: "Scaler × Wispr Flow",
      date: "2026-12",
      format: "3 rounds · grand finale on 13 Dec 2026",
      achievement: null, // participation certificate
      problem: null, // official problem statement not on file yet
      project: null, // entry not confirmed yet
      result: "Took part in the Grand Finale (certificate of participation).",
      link: null,
      repo: null,
      certificate: "/certificates/india-runs-on-voice-2026.pdf",
    },
    {
      name: "Unity Game Jam 2026",
      kind: "Game jam",
      organizer: "Unity",
      date: "2026-11",
      format: "Online · 7 days",
      achievement: null, // mid-table result, so no badge; add one only for a special prize (announced 10 Dec 2026)
      theme: "Lucky Number: “a number that a person believes brings them good fortune”.",
      project: "Lucky Dice, a top-down casino survival game. Your weapon is a die: the roll multiplies your damage, rolling the Lucky Number powers up your shots, and three in a row hits the jackpot. Built in Unity 6 with an AI coding assistant writing the C#; the idea, rules, balance and playtesting are mine.",
      result: "#484 of 894 ranked entries overall. Best category: Fun Factor (#409).",
      stack: ["Unity 6", "C#"],
      link: "https://itch.io/jam/official-unity-game-jam-2026",
      entry: "https://hyperiso.itch.io/lucky-dice",
      repo: null,
    },
    {
      name: "micro1 Eval Hackathon 2026",
      kind: "Hackathon",
      organizer: "micro1, on HackerRank",
      date: "2026-11",
      format: "Online · 30 Oct – 9 Nov 2026",
      achievement: null, // participation certificate
      // From the official participant's guide ("Find What AI Can't Do Yet"), kept in the repo's `submission` tag.
      problem: "Find a real limitation of frontier AI models in a field you know well, and turn it into a rigorous, reproducible eval: clear tasks, reference answers, and a grader that judges reliably.",
      project: "Automata-Synth-Eval: can LLMs, reasoning without tools, build, determinize and minimize finite automata, regular expressions and grammars? 8 tasks, graded by exact formal-language algorithms with no LLM judge. Across 5 model settings, 54 of 120 trials were exactly right. I designed the tasks and checked every reference answer; Claude Code was my pair programmer for the code.",
      stack: ["Python", "pytest"],
      result: "Took part (certificate of participation).",
      link: null,
      video: "https://youtu.be/uoQBka6VnOU",
      repo: "https://github.com/not-Lucifer/microeval1Hackathon",
      certificate: "/certificates/micro1-eval-hackathon-2026.webp",
    },
    {
      name: "HackerRank Orchestrate",
      kind: "Hackathon",
      organizer: "HackerRank",
      date: "2026-10",
      format: "Online",
      achievement: "Bronze medalist",
      rank: 332,
      outOf: 4094,
      percentile: "Top 9%",
      problem: "“Ghost Data Still Exists”: a fictional shop lost $2.4M after a customer it had “deleted” came back from backups, search indexes and sync jobs. Build an AI deletion-audit agent that decides, for 518 requests, whether a person's data is really gone (COMPLETE, INCOMPLETE or NOT_APPLICABLE) and writes the ordered steps to fix or prove it.",
      project: "A deletion-audit agent in Python. It resolves every current and past identifier of a person, reads each record's real state from the evidence files instead of trusting reported status, applies the retention rules, and writes the findings, fixes and checks. Deterministic, standard library only, no model calls in the final run. It scored 100% on status for the 32 labelled samples (in-sample).",
      stack: ["Python"],
      repo: "https://github.com/not-Lucifer/Orchestrate---Oct26",
      link: null,
    },
  ],
  afterHours: [
    { name: "Lucilock", what: "YouTube · Valorant & story-mode gaming", url: "https://www.youtube.com/@LuciLock-i2i" },
    { name: "Lucilock Hub", what: "Discord · gaming & content creation (founder)", url: "https://discord.com/invite/cQdYMTGSWV" },
  ],
  afterHoursSkills: "video editing, visual design, showing up every week",

  // ── Closing notebook ──────────────────────────────────────
  notebook: {
    notes: [
      ["I learn by ", { circle: "building the thing" }, ", then reading how it works."],
      ["I use AI to go faster,", " never to skip understanding."],
      ["Games first. ", "But I'll happily debug your C++."],
    ],
    ticket: ["ABES · CSE '28", "B.TECH, THIRD YEAR"],
    nextCaption: "open to SDE internships. someday, indie games.",
  },
};
