export interface Figure {
  src: string;
  caption: string;
  alt: string;
}

export interface Work {
  id: string;
  name: string;
  kind: string;
  venue?: string;
  title?: string;
  description: string;
  reflection: string;
  authors?: string;
  advisor?: string;
  link: string;
  action: string;
  figures: [Figure, ...Figure[]];
  skills?: string[];
}

function figure(file: string, caption: string, alt: string): Figure {
  return { src: `/images/preview/${file}.webp`, caption, alt };
}

export const research: Work[] = [
  {
    id: "ideaverse",
    name: "Ideaverse",
    kind: "Creativity support",
    venue: "UIST 2026 poster",
    title: "Structuring and Steering Design Brainstorming with a Multi-Agent LLM System",
    description: "I built a brainstorming tool that lets a solo designer direct a discussion among AI agents. Each agent brings a subject specialty and can switch perspectives using the Six Thinking Hats method. On an interactive graph, designers can challenge an idea or branch off in a new direction. We compared this approach with a baseline in an 18-person study.",
    reflection: "Once ideas started to branch, the hard part was finding a thread worth picking up again. Making each turn visible gave the designer a place to intervene.",
    authors: "Chaoran Wu*, Shenghan Gao*, Linjia Liu, Ziyu Zhou, Yang Ouyang, Shizhen Zhang, Yuheng Shao, Yanjun Zhou, Quan Li",
    link: "/papers/Ideaverse-Poster.pdf",
    action: "View UIST poster",
    figures: [
      figure("ideaverse", "UIST research poster", "The Ideaverse system, a sample brainstorming session and results from the study."),
      figure("ideaverse-interface", "Agent discussion and idea graph", "Three interface views show a designer choosing agents, steering their discussion and branching ideas on a graph."),
    ],
  },
  {
    id: "wordcraft",
    name: "WordCraft",
    kind: "Language learning",
    venue: "CHI 2026",
    title: "Scaffolding the Keyword Method for L2 Vocabulary Learning with Multimodal LLMs",
    description: "A learner picks a familiar word that sounds like a new English word, links their meanings and pictures a scene. I led full-stack development and built the controls for composing that image. In one of our two studies, 48 students used WordCraft, GPT-4o or flashcards. We tested recall and interviewed them about their learning strategies.",
    reflection: "A polished picture can skip the part that makes a memory personal. I wanted learners to decide what the picture should help them remember before asking the model to draw it.",
    authors: "Yuheng Shao*, Junjie Xiong*, Chaoran Wu, Xiyuan Wang, Ziyu Zhou, Yang Ouyang, Qinyi Tao, Quan Li",
    link: "https://arxiv.org/abs/2602.00762",
    action: "Read paper",
    figures: [
      figure("wordcraft", "Building a visual mnemonic", "WordCraft shows the target word, sound-alike keywords, an association map and a picture composed by the learner."),
    ],
  },
  {
    id: "cookcopilot",
    name: "CookCopilot",
    kind: "Digital fabrication",
    venue: "CHI 2027",
    title: "An End-to-End Pipeline for Personalized Food Design and 3D Printing",
    description: "How do you turn a dietary goal into a meal that a printer can actually make? I designed how a chef agent and a nutritionist agent negotiate flavor and nutrition, and built the nutrient visualizations. We connected the design tool to a library of tested food pastes and a custom printer. Eight participants designed and tasted their own dishes.",
    reflection: "The printer gave us a concrete test for a generated recipe. A promising ingredient combination still had to hold its shape through extrusion and cooking.",
    authors: "Mako Miyatake*, Suk Min Hwang*, Chaoran Wu, Anna Matsumoto, Hila Mor, Mina Huh, Lining Yao",
    link: "https://drive.google.com/file/d/10uYe9mULlm0CN2l0o96Z9CjL_wUb2Sny/view",
    action: "Read manuscript",
    figures: [
      figure("cookcopilot-dishes", "Six printed dishes before and after cooking", "Six recipes for pizzas, dumplings and fritters connect nutrition targets to printable shapes and photographs of each finished dish."),
      figure("cookcopilot", "From dietary preferences to a printed dish", "The pipeline links a food brief, nutritional targets and shape design to cartridges, a 3D printer and a cooked dish."),
      figure("cookcopilot-nutrition", "Adjusting nutritional targets", "Calorie controls and nutrient charts show the relationship between meal portions and daily targets."),
    ],
  },
  {
    id: "traceweave",
    name: "TraceWeave",
    kind: "Collaborative sketching",
    venue: "CHI 2027",
    title: "Evidence-Grounded Retrospective Sensemaking for Evolving Collaborative Sketches",
    description: "Why did a team erase a line or move a drawing? We synchronized whiteboard strokes with speech so a designer can select one region, replay its history and check AI interpretations against the conversation. After a formative study with nine people, we ran a 12-person comparison. Participants found it easier to trace an idea to its source than with replay, transcripts and AI summaries alone.",
    reflection: "Two people can remember the same sketch differently. Keeping a proposed explanation beside the original exchange gives a returning teammate room to disagree.",
    authors: "Hailiang Zhu, Chaoran Wu, Kehong Gao, Linjia Liu, Quan Li",
    link: "",
    action: "",
    figures: [
      figure("traceweave-history", "Revisiting one part of the whiteboard", "A selection on a sketch brings up a synchronized transcript, stroke history and timeline."),
      figure("traceweave-evidence", "Checking a proposed interpretation", "An interpretation map connects the selected sketch to discussion excerpts and editable claims."),
      figure("traceweave", "From live sketching to a reusable note", "The workflow follows a group discussion through review of the evidence to a note for a new design session."),
    ],
  },
  {
    id: "helix",
    name: "Helix",
    kind: "Visual analytics",
    venue: "CHI 2027",
    title: "Structuring Analytical State to Support Human–LLM Common Ground in Exploratory Data Analysis",
    description: "We surveyed 39 data practitioners and interviewed five of them about losing track of an analysis in chat. Helix connects questions, code, charts and judgments on a canvas. One agent records the analyst’s expectations. A second examines the data before seeing those expectations. In a nine-person comparison, participants found it easier to trace evidence with Helix.",
    reflection: "I want to know when the data contradict my hunch. Separating the first analysis from the expectation makes that disagreement easier to spot and revisit.",
    authors: "Longfei Chen, Daiqing Wu, Chaoran Wu, Quan Li",
    link: "",
    action: "",
    figures: [
      figure("helix-analysis", "A canvas for reviewing an analysis", "The Helix canvas connects analytical goals, code, charts and judgments alongside a conversation panel."),
      figure("helix", "Comparing an expectation with evidence", "An intent agent and a data agent follow separate paths before comparing the evidence with the original expectation."),
    ],
  },
];

export const designs: Work[] = [
  {
    id: "ai-ching",
    name: "AI Ching",
    kind: "Mixed reality",
    title: "Embodying Cognitive Delegation through a Mixed-Reality Divination Ritual",
    description: "I designed a mixed-reality ritual around the square opening of a giant coin. Standing inside it, visitors ask a question, cast virtual coins in a temple and receive an AI reading. Back in the physical room, the answer sits on a computer screen and the coin still surrounds them.",
    reflection: "The hand seems to direct the ritual while the body stays inside a frame someone else chose. I wanted visitors to feel that tension when deciding how much authority to give an answer.",
    authors: "Chaoran Wu, Yanjun Zhou",
    link: "https://drive.google.com/file/d/1EWL8vCy4vhudFFuPc5h0QJSleDsdAqw-/view",
    action: "Read project text",
    figures: [
      figure("ai-ching", "Entering the virtual temple", "An elevated altar stands over water beneath sweeping ink marks and a procession of coins."),
      figure("ai-ching-toss", "Casting the coins", "Three bronze coins with square openings turn in the air above the altar."),
      figure("ai-ching-return", "Returning to the computer", "A vintage computer displays the visitor’s question at the threshold of the mixed-reality experience."),
    ],
  },
  {
    id: "meaning-ish",
    name: "Meaning-ish",
    kind: "Critical design",
    title: "Questioning the Promise of an AI-Powered Future",
    description: "I turned three everyday actions into negotiations with a machine. A camera tells you where to insert a straw. A printer rewrites the page you asked it to copy. A lamp decides whether your request for light makes sense.",
    reflection: "The delay is part of the piece. Waiting for permission to turn on a light makes it easy to notice who has gained control and who is doing the extra work.",
    authors: "Chaoran Wu, Yanjun Zhou",
    link: "https://drive.google.com/file/d/1U8hMLmG17s6dtWIkf_9LnPFSRczw82oe/view",
    action: "Read project text",
    figures: [
      figure("meaning-ish", "The three stations", "A cup, a printer and a lamp stand on individual plinths beside three displays."),
      figure("meaning-ish-straw", "Insert it", "A display calculates where a straw should pierce the film on a sealed cup."),
      figure("meaning-ish-light", "Open it", "A screen evaluates the lighting conditions before the lamp turns on."),
    ],
  },
  {
    id: "forge",
    name: "Forge",
    kind: "Tangible rhythm game",
    description: "In Forge, players shape a blade by striking a physical hammer to the beat. I worked on the pressure sensor and camera tracking that bring the hammer’s impact and position into Unity. Players judge the next strike from the sound, the glowing metal and the rhythm of the song.",
    reflection: "The most useful feedback has to arrive while the hammer is still in motion. A score at the end of the song comes too late to help with the next swing.",
    authors: "Chaoran Wu, Leshi Li, Changqing Wen, You Li",
    advisor: "Yanjun Zhou",
    link: "/images/preview/forge-poster.webp",
    action: "View poster",
    figures: [
      figure("forge", "Striking on the beat", "A hammer hits the glowing blade in Unity as a live camera inset follows the physical controller."),
      figure("forge-studio", "The workshop", "The workshop contains an anvil, a furnace and the records used to choose a rhythm."),
      figure("forge-poster", "Controller and game design", "The team poster shows the pressure sensor, physical hammer, camera marker and gameplay loop."),
    ],
  },
  {
    id: "neural-tide",
    name: "Neural Tide",
    kind: "Interactive installation",
    venue: "Ars Electronica 2025",
    description: "I led a team building an installation that turns live EEG signals into ocean waves. Visitors answer five questions about unsettling futures. Their choices shape a personal narrative, while their brain activity draws a shifting line through the projected text.",
    reflection: "A wave can look more certain than the signal behind it. I wanted visitors to question what a trace can tell them about fear, and what they bring to the reading themselves.",
    authors: "Yuxiao Wu, Chaoran Wu, Yucong Zhang",
    advisor: "Yanjun Zhou",
    link: "https://ars.electronica.art/panic/en/view/neural-tide-20e38ddb450c81dd877fd3e8ab9b9173/",
    action: "View exhibition",
    figures: [
      figure("neural-tide", "A question and a live signal", "A question about artificial intelligence and global supply chains appears above waves made from EEG data."),
    ],
    skills: ["Processing", "EEG", "Supervised Learning"],
  },
  {
    id: "kiwi-plus",
    name: "Kiwi Plus",
    kind: "Learning platform",
    description: "I led a team extending NYU Shanghai’s Kiwi platform for programming classes. We compared the structure of a student’s code with a teacher’s reference solution to offer hints in stages. A second workspace invites students to apply those ideas to cases from other disciplines.",
    reflection: "A hint can quietly do the whole exercise for someone. My test for each hint was whether the student still had a meaningful decision to make.",
    authors: "Chaoran Wu, Ziyu Zhou, Leshi Li, Linjia Liu",
    link: "https://www.notion.so/Kiwi-Plus-33e47ffe671280808fdddb96a356d5e0",
    action: "View project",
    figures: [
      figure("kiwi-plus", "Student and instructor entry points", "The Kiwi Plus welcome screen offers separate student and instructor sign-ins."),
      figure("kiwi-plus-poster", "How hints and case studies work", "The team poster diagrams the student and instructor workflows, code comparison and case-based learning."),
    ],
    skills: ["Node.js", "Python"],
  },
  {
    id: "mana-mingle",
    name: "Mana Mingle",
    kind: "Multiplayer game",
    description: "In this multiplayer Unity game, players collect spell cards around a town and spend mana to cast them in duels. I worked on spell effects and sounds, the health and mana display, and where players spawn and find trophies.",
    reflection: "Placing a spell card is a way of designing a decision. A card in the open asks a player to weigh a new ability against the safety of their current position.",
    authors: "Chaoran Wu, Leshi Li, Haoxu Ye",
    link: "https://www.bilibili.com/video/BV16t8ceBEbo/",
    action: "Watch demo",
    figures: [
      figure("mana-mingle", "A rooftop duel", "Mana Mingle gameplay overlooking the town from a rooftop, with spell slots and a minimap."),
    ],
    skills: ["Unity", "Pixel Asset"],
  },
];
