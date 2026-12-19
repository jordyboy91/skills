const topics = [
  {
    id: "foundations",
    category: "ai",
    categoryLabel: "AI / model layer",
    title: "Foundations & modeling",
    subtitle: "Teach systems what to notice, predict, and create.",
    description: "The model layer turns data and objectives into reusable capability. In a game context, that means choosing what the system should learn, what it should never invent, and how much control the team keeps over the result.",
    modes: ["build"],
    tags: ["LoRA / QLoRA", "RLHF / RLAIF", "Embeddings"],
    items: ["Pretraining and fine-tuning strategies", "Distillation and quantization for production", "Multimodal fusion across text, image, audio, and motion", "Evaluation sets that reflect the actual player experience"],
    question: "What capability is worth learning, and which constraints must be authored into the model?",
    accent: "#66e1e8"
  },
  {
    id: "inference",
    category: "ai",
    categoryLabel: "AI / serving layer",
    title: "Inference & serving",
    subtitle: "Make intelligence fast enough, cheap enough, and close enough.",
    description: "A clever model is only useful when it can meet the frame budget, memory budget, and reliability bar of the product. Serving choices shape whether an experience belongs on a local machine, a server, or an edge device.",
    modes: ["build", "runtime"],
    tags: ["llama.cpp", "KV cache", "Edge / NPU"],
    items: ["Local runtimes such as llama.cpp, Ollama, and LM Studio", "vLLM, TensorRT, batching, and GPU scheduling", "Speculative decoding and KV-cache optimization", "Fallback behavior when latency or connectivity changes"],
    question: "What is the maximum response time the player will feel, and where should the computation happen?",
    accent: "#8aa7ff"
  },
  {
    id: "retrieval",
    category: "ai",
    categoryLabel: "AI / memory layer",
    title: "Retrieval, memory & agents",
    subtitle: "Give systems context without giving them the keys to everything.",
    description: "RAG, memory, and tool use connect a model to the world around it. The hard design work is deciding what can be remembered, retrieved, acted on, or forgotten—and how that remains inspectable.",
    modes: ["build", "runtime"],
    tags: ["RAG", "MCP", "Guardrails"],
    items: ["Vector and hybrid retrieval over game knowledge", "Episodic and semantic memory with clear expiry rules", "Tool calling, planners, and multi-agent orchestration", "Prompt-injection defenses and permission boundaries"],
    question: "What context should the system be allowed to use, and what action should require an explicit boundary?",
    accent: "#c7a8ff"
  },
  {
    id: "perception",
    category: "ai",
    categoryLabel: "AI / perception layer",
    title: "Perception & generation",
    subtitle: "Turn worlds, voices, and gestures into inputs and outputs.",
    description: "Perception and generation cover the expressive surface of AI: seeing, hearing, speaking, animating, and creating. In games, quality is measured by coherence, timing, style, and whether the output belongs to the world.",
    modes: ["build", "runtime"],
    tags: ["VLMs", "Speech", "3D / video"],
    items: ["OCR, detection, segmentation, and vision-language models", "ASR, TTS, diarization, and expressive prosody", "Video, world models, and 3D/CAD synthesis", "Code and asset generation with provenance attached"],
    question: "What does the player need to perceive or express, and what makes the output feel native to this world?",
    accent: "#ff9ecf"
  },
  {
    id: "science",
    category: "ai",
    categoryLabel: "AI / operations layer",
    title: "Science, ops & security",
    subtitle: "Measure the system before the system measures the player.",
    description: "Forecasting, anomaly detection, red-teaming, and observability turn AI from a demo into an accountable production system. These practices reveal failure modes before they become player-facing incidents.",
    modes: ["build"],
    tags: ["Evals", "Telemetry", "Red-teaming"],
    items: ["Forecasting and anomaly detection over production telemetry", "Safety evaluations and adversarial testing", "Prompt-injection and tool-abuse defenses", "Observability for quality, latency, cost, and drift"],
    question: "Which failure would be most expensive or harmful, and how will the team detect it before release?",
    accent: "#9be5bd"
  },
  {
    id: "policy",
    category: "ai",
    categoryLabel: "AI / policy layer",
    title: "Policy & economics",
    subtitle: "Make the contract around intelligence visible.",
    description: "Licensing, provenance, compute economics, copyright, compliance, and labor changes are part of the product surface. A responsible system makes its inputs, outputs, costs, and limits legible to the people who depend on it.",
    modes: ["build", "runtime", "ecosystem"],
    tags: ["Provenance", "Copyright", "Compute"],
    items: ["Model, asset, voice, and data licensing", "Watermarking, disclosure, and content provenance", "Compute economics and vendor lock-in", "Copyright, privacy, compliance, and labor impact"],
    question: "What is the social and economic contract of this feature, and can users understand it?",
    accent: "#f0c77a"
  },
  {
    id: "design",
    category: "games",
    categoryLabel: "Games / design layer",
    title: "Design & systems",
    subtitle: "Protect the reason the game is fun.",
    description: "Core loops, progression, economies, level design, narrative pacing, and UX give a game its meaning. AI can support these systems, but it should be evaluated against player agency and the intended emotional rhythm.",
    modes: ["build", "runtime"],
    tags: ["Core loops", "Progression", "Economy"],
    items: ["Mechanics and player feedback loops", "Progression curves and loot math", "Level design, pacing, and encounter structure", "Narrative delivery, UX, and accessibility"],
    question: "Which player decision should feel meaningful, and what system reinforces that feeling?",
    accent: "#f0c77a"
  },
  {
    id: "engine",
    category: "games",
    categoryLabel: "Games / engine layer",
    title: "Engine & rendering",
    subtitle: "Turn intent into a stable, responsive world.",
    description: "Scene graphs, ECS or OOP architecture, rendering, physics, networking, and shaders are the machinery underneath play. Any AI feature must respect determinism, frame time, synchronization, and the realities of the target platform.",
    modes: ["build", "runtime"],
    tags: ["ECS / OOP", "Shaders", "Netcode"],
    items: ["Scene graphs, ECS/OOP architecture, and data flow", "Rasterization, ray tracing, and shader systems", "Physics, cloth, destruction, and simulation budgets", "Networking, replication, rollback, and netcode"],
    question: "What must remain deterministic and within budget for the world to feel trustworthy?",
    accent: "#8aa7ff"
  },
  {
    id: "content",
    category: "games",
    categoryLabel: "Games / craft layer",
    title: "Content craft",
    subtitle: "Give the world a style worth protecting.",
    description: "Concept art, modeling, rigging, animation, lighting, VFX, foley, and scoring are authored craft. AI can accelerate drafts and variations, but the pipeline still needs a coherent visual and sonic language.",
    modes: ["build"],
    tags: ["Animation", "VFX", "Foley"],
    items: ["Concept art and hard-surface or organic modeling", "Rigging, lip-sync, keyframe, and mocap animation", "Lighting, VFX, foley, and scoring", "Style guides, review gates, and asset provenance"],
    question: "What makes this world recognizable, and which parts of that style need a human gate?",
    accent: "#ff9ecf"
  },
  {
    id: "shipping",
    category: "games",
    categoryLabel: "Games / shipping layer",
    title: "Platform & shipping",
    subtitle: "Get the experience safely into players' hands.",
    description: "Build pipelines, shader pre-caching, certification, anti-cheat, saves, cloud sync, and localization turn a project into a product. AI adds new runtime and content dependencies that shipping systems must make observable.",
    modes: ["build", "ecosystem"],
    tags: ["Builds", "Certification", "Localization"],
    items: ["Build, patch, and shader pre-caching pipelines", "Platform certification and TRC/XR requirements", "Anti-cheat, save integrity, and cloud synchronization", "Localization, accessibility, and release operations"],
    question: "What can fail after launch, and how will the team recover without breaking trust?",
    accent: "#9be5bd"
  },
  {
    id: "culture",
    category: "games",
    categoryLabel: "Games / community layer",
    title: "Culture & business",
    subtitle: "Design for the life of the game beyond the launch.",
    description: "Genres, modding, UGC, speedrunning, esports, storefronts, live operations, and community management shape what a game becomes. AI changes who can make, remix, moderate, and compete inside that culture.",
    modes: ["runtime", "ecosystem"],
    tags: ["UGC", "Live ops", "Community"],
    items: ["Genres, modding, UGC ecosystems, and creator tools", "Speedrunning, esports, and competitive integrity", "Storefronts, live operations, and sustainable economies", "Community management and player feedback loops"],
    question: "Who gets to shape this game after launch, and what norms keep that participation healthy?",
    accent: "#c7a8ff"
  },
  {
    id: "build-overlap",
    category: "overlap",
    categoryLabel: "AI × Games / build",
    title: "Inside the build",
    subtitle: "Use intelligence to widen the team's creative bandwidth.",
    description: "The build-time overlap is where AI can draft, transform, test, and balance. The strongest workflows keep artists and engineers in the loop, expose provenance, and make review faster rather than optional.",
    modes: ["build"],
    tags: ["Asset drafting", "QA bots", "Telemetry"],
    items: ["Asset drafting, rigging, lip-sync, and animation support", "Code and shader copilots with project-aware context", "Automated QA bots and regression triage", "Telemetry analysis and economy balancing"],
    question: "Where can a reversible draft save the team time without hiding a consequential decision?",
    accent: "#66e1e8"
  },
  {
    id: "runtime-overlap",
    category: "overlap",
    categoryLabel: "AI × Games / runtime",
    title: "Inside the runtime",
    subtitle: "Make the world responsive without making it unknowable.",
    description: "Runtime AI changes what the player can encounter: NPC cognition, dynamic dialogue, adaptive difficulty, learned opponents, and procedural or hybrid worlds. The design challenge is bounded surprise—novelty with readable rules.",
    modes: ["runtime"],
    tags: ["NPCs", "Adaptive difficulty", "Worlds"],
    items: ["NPC cognition, goals, memory, and social behavior", "Dynamic dialogue with authored guardrails", "Adaptive difficulty and learned opponents", "Procedural and hybrid worlds with stable design intent"],
    question: "What should surprise the player, and what rules must remain legible when it does?",
    accent: "#c7a8ff"
  },
  {
    id: "ecosystem-overlap",
    category: "overlap",
    categoryLabel: "AI × Games / ecosystem",
    title: "Inside the ecosystem",
    subtitle: "Build the social and technical contract around participation.",
    description: "The ecosystem overlap is where tools, players, creators, platforms, and moderators meet. It includes UGC assistants, voice and localization pipelines, anti-cheat, moderation, provenance, and clear disclosure.",
    modes: ["ecosystem"],
    tags: ["UGC assistants", "Moderation", "Provenance"],
    items: ["UGC and modding assistants with permission boundaries", "Voice, localization, and accessibility pipelines", "Anti-cheat, safety, moderation, and abuse response", "Provenance and disclosure rules for generated content"],
    question: "What rights, responsibilities, and signals do participants need to trust the system?",
    accent: "#ff9ecf"
  }
];

const skills = [
  {
    name: "github-repository-intelligence",
    title: "GitHub Repository Intelligence",
    category: "Repository intelligence",
    description: "Research repositories, source files, commits, issues, pull requests, licensing, maintenance, and security using primary evidence.",
    tags: ["Research", "GitHub", "Evidence"],
    href: "https://github.com/jordyboy91/skills/blob/main/skills/github-repository-intelligence/SKILL.md"
  },
  {
    name: "research-evidence-and-synthesis",
    title: "Research Evidence & Synthesis",
    category: "Research operations",
    description: "Turn questions into testable claims with source hierarchy, provenance, verification, confidence, and reproducible findings.",
    tags: ["Synthesis", "Provenance", "Confidence"],
    href: "https://github.com/jordyboy91/skills/blob/main/skills/research-evidence-and-synthesis/SKILL.md"
  },
  {
    name: "linkedin-market-intelligence",
    title: "LinkedIn Market Intelligence",
    category: "Market research",
    description: "Research public company, product, hiring, and market signals while respecting API permissions and privacy.",
    tags: ["Companies", "Hiring", "Market"],
    href: "https://github.com/jordyboy91/skills/blob/main/skills/linkedin-market-intelligence/SKILL.md"
  },
  {
    name: "reddit-community-intelligence",
    title: "Reddit Community Intelligence",
    category: "Community research",
    description: "Study community discussions and user experiences as qualitative evidence with sampling limits and privacy safeguards.",
    tags: ["Community", "Sentiment", "Qualitative"],
    href: "https://github.com/jordyboy91/skills/blob/main/skills/reddit-community-intelligence/SKILL.md"
  },
  {
    name: "replit-build-review",
    title: "Replit Build & Review",
    category: "Build and QA",
    description: "Review Replit Agent builds, MCP integration, deployment readiness, accessibility, security, dependency risk, and test quality.",
    tags: ["Build", "QA", "Deployment"],
    href: "https://github.com/jordyboy91/skills/blob/main/skills/replit-build-review/SKILL.md"
  },
  {
    name: "kudosity-setup",
    title: "Kudosity Setup",
    category: "Getting started",
    description: "Set up a Kudosity account, credentials, API choice, sender, and verification path before the first message.",
    tags: ["Setup", "Credentials", "Sender"],
    href: "https://github.com/jordyboy91/skills/blob/main/skills/kudosity-setup/SKILL.md"
  },
  {
    name: "kudosity-sms",
    title: "Kudosity SMS",
    category: "Messaging",
    description: "Send single-recipient or list-based SMS, schedule sends, track links, and wire delivery callbacks.",
    tags: ["SMS", "Bulk", "Scheduling"],
    href: "https://github.com/jordyboy91/skills/blob/main/skills/kudosity-sms/SKILL.md"
  },
  {
    name: "kudosity-mms",
    title: "Kudosity MMS",
    category: "Messaging",
    description: "Send multimedia messages with image, GIF, video, and audio attachments through the Kudosity platform.",
    tags: ["MMS", "Media", "Attachments"],
    href: "https://github.com/jordyboy91/skills/blob/main/skills/kudosity-mms/SKILL.md"
  },
  {
    name: "kudosity-rcs",
    title: "Kudosity RCS",
    category: "Messaging",
    description: "Send RCS through a registered agent ID, check capability, and configure SMS fallback for unsupported devices.",
    tags: ["RCS", "Agent ID", "Fallback"],
    href: "https://github.com/jordyboy91/skills/blob/main/skills/kudosity-rcs/SKILL.md"
  },
  {
    name: "kudosity-whatsapp",
    title: "Kudosity WhatsApp",
    category: "Messaging",
    description: "Choose templates or free-form text around the 24-hour service window, opt-in requirements, fallback, and status.",
    tags: ["WhatsApp", "Templates", "Opt-in"],
    href: "https://github.com/jordyboy91/skills/blob/main/skills/kudosity-whatsapp/SKILL.md"
  },
  {
    name: "kudosity-whatsapp-templates",
    title: "Kudosity WhatsApp Templates",
    category: "Messaging",
    description: "Use approved WhatsApp templates with correct naming, parameters, locales, media headers, buttons, and custom content.",
    tags: ["WhatsApp", "Locales", "Buttons"],
    href: "https://github.com/jordyboy91/skills/blob/main/skills/kudosity-whatsapp-templates/SKILL.md"
  },
  {
    name: "kudosity-contacts-lists",
    title: "Kudosity Contacts & Lists",
    category: "Audience",
    description: "Create lists, manage members, import CSV audiences, and handle opt-outs and unsubscribes compliantly.",
    tags: ["Contacts", "Lists", "Opt-out"],
    href: "https://github.com/jordyboy91/skills/blob/main/skills/kudosity-contacts-lists/SKILL.md"
  },
  {
    name: "kudosity-webhooks",
    title: "Kudosity Webhooks",
    category: "Platform",
    description: "Create and manage callbacks for delivery status, inbound replies, link hits, MMS events, and opt-outs.",
    tags: ["Webhooks", "Callbacks", "Delivery"],
    href: "https://github.com/jordyboy91/skills/blob/main/skills/kudosity-webhooks/SKILL.md"
  },
  {
    name: "collecting-performance-data-with-visual-studio-profiler",
    title: "Visual Studio Profiler",
    category: "Host runtime / performance",
    description: "Create or profile benchmarks, performance tests, traces, CPU, allocations, GC, latency, and responsiveness investigations.",
    tags: ["Profiling", "Benchmarks", "Performance"],
    href: null
  },
  {
    name: "customize-cloud-agent",
    title: "Cloud Agent Customization",
    category: "Host runtime / cloud",
    description: "Configure Copilot cloud-agent setup steps, runners, preinstalled tools, and environment settings.",
    tags: ["Cloud agent", "Runners", "Setup"],
    href: null
  },
  {
    name: "github-pr-media",
    title: "GitHub PR Media",
    category: "Host runtime / GitHub",
    description: "Upload approved images or videos for GitHub pull request descriptions and comments.",
    tags: ["Pull requests", "Images", "Video"],
    href: null
  }
];

const categoryNames = {
  all: "All frontiers",
  ai: "AI beyond games",
  games: "Games beyond AI",
  overlap: "AI × Games"
};

const modeNames = {
  all: "All frontiers",
  build: "Inside the build",
  runtime: "Inside the runtime",
  ecosystem: "Inside the ecosystem"
};

const state = {
  category: "all",
  mode: "all",
  query: "",
  selectedId: null
};

const elements = {
  grid: document.querySelector("#topic-grid"),
  empty: document.querySelector("#empty-state"),
  resultsTitle: document.querySelector("#results-title"),
  resultCount: document.querySelector("#result-count"),
  search: document.querySelector("#search-input"),
  detailKicker: document.querySelector("#detail-kicker"),
  detailTitle: document.querySelector("#detail-title"),
  detailSubtitle: document.querySelector("#detail-subtitle"),
  detailBadge: document.querySelector("#detail-badge"),
  detailDescription: document.querySelector("#detail-description"),
  detailTopics: document.querySelector("#detail-topics"),
  detailQuestion: document.querySelector("#detail-question"),
  themeToggle: document.querySelector("#theme-toggle"),
  skillGrid: document.querySelector("#skill-grid"),
  skillSearch: document.querySelector("#skill-search"),
  skillResultCount: document.querySelector("#skill-result-count")
};

function getFilteredTopics() {
  const query = state.query.trim().toLowerCase();

  return topics.filter((topic) => {
    const matchesCategory = state.category === "all" || topic.category === state.category;
    const matchesMode = state.mode === "all" || topic.modes.includes(state.mode);
    const searchable = [topic.title, topic.subtitle, topic.description, topic.categoryLabel, ...topic.tags, ...topic.items].join(" ").toLowerCase();
    const matchesQuery = !query || searchable.includes(query);
    return matchesCategory && matchesMode && matchesQuery;
  });
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderCards() {
  const filteredTopics = getFilteredTopics();
  const selectedTopic = topics.find((topic) => topic.id === state.selectedId);

  elements.resultsTitle.textContent = state.query ? `Results for “${state.query}”` : (state.mode !== "all" ? modeNames[state.mode] : categoryNames[state.category]);
  elements.resultCount.textContent = `${filteredTopics.length} ${filteredTopics.length === 1 ? "result" : "results"}`;
  elements.empty.hidden = filteredTopics.length > 0;
  elements.grid.hidden = filteredTopics.length === 0;

  elements.grid.innerHTML = filteredTopics.map((topic) => `
    <button class="topic-card ${selectedTopic?.id === topic.id ? "is-selected" : ""}" style="--card-accent: ${topic.accent}" type="button" data-topic-id="${topic.id}" aria-label="Open ${escapeHtml(topic.title)} field notes">
      <span class="card-topline">
        <span class="card-category">${escapeHtml(topic.categoryLabel)}</span>
        <span class="card-arrow" aria-hidden="true">↗</span>
      </span>
      <h4>${escapeHtml(topic.title)}</h4>
      <p>${escapeHtml(topic.subtitle)}</p>
      <span class="card-tags">${topic.tags.slice(0, 3).map((tag) => `<span class="card-tag">${escapeHtml(tag)}</span>`).join("")}</span>
    </button>
  `).join("");
}

function getFilteredSkills() {
  const query = elements.skillSearch.value.trim().toLowerCase();
  if (!query) return skills;

  return skills.filter((skill) => [skill.name, skill.title, skill.category, skill.description, ...skill.tags].join(" ").toLowerCase().includes(query));
}

function renderSkills() {
  const filteredSkills = getFilteredSkills();
  elements.skillResultCount.textContent = `${filteredSkills.length} ${filteredSkills.length === 1 ? "skill" : "skills"}`;

  if (filteredSkills.length === 0) {
    elements.skillGrid.innerHTML = `<div class="skill-empty"><strong>No skill found.</strong><span>Try a broader search.</span></div>`;
    return;
  }

  elements.skillGrid.innerHTML = filteredSkills.map((skill, index) => `
    <article class="skill-card">
      <div class="skill-card-topline"><span class="skill-category">${escapeHtml(skill.category)}</span><span class="skill-index">${String(index + 1).padStart(2, "0")}</span></div>
      <h3>${escapeHtml(skill.title)}</h3>
      <p>${escapeHtml(skill.description)}</p>
      <div class="skill-tags">${skill.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}</div>
      ${skill.href ? `<a class="skill-link" href="${escapeHtml(skill.href)}" target="_blank" rel="noopener noreferrer">Open skill source <span aria-hidden="true">↗</span></a>` : `<span class="skill-link skill-link-muted">Available through the host runtime</span>`}
    </article>
  `).join("");
}

function renderDetail(topic) {
  if (!topic) {
    elements.detailKicker.textContent = "Selected frontier";
    elements.detailTitle.textContent = "Start with a card.";
    elements.detailSubtitle.textContent = "Choose any frontier above to open its field notes.";
    elements.detailBadge.textContent = "Atlas note";
    elements.detailDescription.textContent = "The useful question is rarely “Can AI do this?” Start with the player experience, production constraint, or community contract you are trying to improve.";
    elements.detailTopics.innerHTML = "<li>Select a topic to see its scope.</li>";
    elements.detailQuestion.textContent = "What should remain authored, deterministic, and legible to the player?";
    return;
  }

  elements.detailKicker.textContent = topic.categoryLabel;
  elements.detailTitle.textContent = topic.title;
  elements.detailSubtitle.textContent = topic.subtitle;
  elements.detailBadge.textContent = topic.modes.map((mode) => modeNames[mode].replace("Inside the ", "")).join(" · ");
  elements.detailDescription.textContent = topic.description;
  elements.detailTopics.innerHTML = topic.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
  elements.detailQuestion.textContent = topic.question;
}

function selectTopic(id, shouldScroll = true) {
  const topic = topics.find((candidate) => candidate.id === id);
  if (!topic) return;

  state.selectedId = id;
  renderCards();
  renderDetail(topic);
  window.history.replaceState(null, "", `#topic/${id}`);

  if (shouldScroll) {
    document.querySelector("#detail-panel").scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function updateFilterButtons() {
  document.querySelectorAll("[data-filter-category]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.filterCategory === state.category);
  });
  document.querySelectorAll("[data-filter-mode]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.filterMode === state.mode);
  });
}

function setCategory(category) {
  state.category = category;
  state.selectedId = null;
  updateFilterButtons();
  renderCards();
  renderDetail(null);
}

function setMode(mode) {
  state.mode = mode;
  state.selectedId = null;
  updateFilterButtons();
  renderCards();
  renderDetail(null);
}

function resetFilters() {
  state.category = "all";
  state.mode = "all";
  state.query = "";
  state.selectedId = null;
  elements.search.value = "";
  updateFilterButtons();
  renderCards();
  renderDetail(null);
}

function restoreHash() {
  const match = window.location.hash.match(/^#topic\/(.+)$/);
  if (match && topics.some((topic) => topic.id === match[1])) {
    selectTopic(match[1], false);
  }
}

function setTheme(theme) {
  document.body.classList.toggle("light", theme === "light");
  elements.themeToggle.textContent = theme === "light" ? "☼" : "◐";
  elements.themeToggle.setAttribute("aria-label", theme === "light" ? "Switch to dark theme" : "Switch to light theme");
  try {
    window.localStorage.setItem("atlas-theme", theme);
  } catch {
    // Local storage may be unavailable in a restricted browser context.
  }
}

function initializeTheme() {
  let savedTheme = null;
  try {
    savedTheme = window.localStorage.getItem("atlas-theme");
  } catch {
    savedTheme = null;
  }
  setTheme(savedTheme || (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"));
}

function registerOfflineShell() {
  if (!("serviceWorker" in navigator)) return;

  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch((error) => {
      console.warn("Offline shell registration failed.", error);
    });
  });
}

document.addEventListener("click", (event) => {
  const topicButton = event.target.closest("[data-topic-id]");
  if (topicButton) {
    selectTopic(topicButton.dataset.topicId);
    return;
  }

  const categoryButton = event.target.closest("[data-filter-category]");
  if (categoryButton) {
    setCategory(categoryButton.dataset.filterCategory);
    return;
  }

  const modeButton = event.target.closest("[data-filter-mode]");
  if (modeButton) {
    setMode(modeButton.dataset.filterMode);
    return;
  }

  const pathButton = event.target.closest("[data-path-mode]");
  if (pathButton) {
    setMode(pathButton.dataset.pathMode);
    document.querySelector("#explore").scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
});

elements.search.addEventListener("input", (event) => {
  state.query = event.target.value;
  state.selectedId = null;
  renderCards();
  renderDetail(null);
});

elements.skillSearch.addEventListener("input", renderSkills);

document.querySelector("#reset-button").addEventListener("click", resetFilters);
document.querySelector("#empty-reset").addEventListener("click", resetFilters);
document.querySelector("#surprise-button").addEventListener("click", () => {
  const pool = getFilteredTopics();
  const topic = pool[Math.floor(Math.random() * pool.length)] || topics[Math.floor(Math.random() * topics.length)];
  selectTopic(topic.id);
});
elements.themeToggle.addEventListener("click", () => {
  setTheme(document.body.classList.contains("light") ? "dark" : "light");
});

document.addEventListener("keydown", (event) => {
  const searchFields = [elements.search, elements.skillSearch];
  if (event.key === "/" && !searchFields.includes(document.activeElement)) {
    event.preventDefault();
    elements.search.focus();
  }
  if (event.key === "Escape" && document.activeElement === elements.search) {
    elements.search.value = "";
    state.query = "";
    renderCards();
    renderDetail(null);
    elements.search.blur();
  }
  if (event.key === "Escape" && document.activeElement === elements.skillSearch) {
    elements.skillSearch.value = "";
    renderSkills();
    elements.skillSearch.blur();
  }
});

document.addEventListener("DOMContentLoaded", () => {
  document.querySelector("#topic-count").textContent = topics.length;
  document.querySelector("#ai-count").textContent = topics.filter((topic) => topic.category === "ai").length;
  document.querySelector("#game-count").textContent = topics.filter((topic) => topic.category === "games").length;
  document.querySelector("#game-facing-count").textContent = topics.filter((topic) => topic.category === "games" || topic.category === "overlap").length;
  document.querySelector("#overlap-count").textContent = topics.filter((topic) => topic.category === "overlap").length;
  document.querySelector("#repository-skill-count").textContent = skills.filter((skill) => skill.href).length;
  document.querySelector("#skill-count").textContent = skills.length;
  initializeTheme();
  renderCards();
  renderSkills();
  renderDetail(null);
  restoreHash();
  registerOfflineShell();
});
