import { designs, research } from "./works";

export const siteConfig = {
  name: "Chaoran Wu",
  title: "CS × Interaction Design Student @ ShanghaiTech University",
  description: "Chaoran Wu’s research and design portfolio. Human–AI interaction, creativity support tools, and learning at ShanghaiTech University.",
  intro: [
    "I study human–AI interaction and design",
    "tools for creativity and learning.",
  ],
  profile: [
    "I study computer science and interaction design at ShanghaiTech University, where I do research in the ViSeer Lab with Professor Quan Li.",
    "I’m interested in how people think with AI. I work on creativity support tools, interactive installations and new ways to learn through games.",
  ],
  accentColor: "#1d4ed8",
  social: {
    email: "wuchr2023@shanghaitech.edu.cn",
    linkedin: "https://www.linkedin.com/in/chaoran-wu-76ba2438b/",
    instagram: "https://www.instagram.com/detach_t/",
    github: "https://github.com/DetachWu",
  },
  aboutMe:
    "I'm a Junior undergraduate student from ViSeer Lab directed by Professor Quan Li at ShanghaiTech University. I work at the intersection of Computer Science and Interaction Design, exploring how AI can become a collaborative partner in human thinking. I am interested in designing creativity support systems and critical design installations that investigate new paradigms of human–AI collaboration. I am also interested in AI for education and gamified learning experiences. Currently, I am seeking PhD opportunities in human–AI interaction, AI-supported creativity, and AI for education.",
  skills: ["Python", "C++", "Processing", "Node.js", "React", "Arduino", "Unity", "Figma", "TouchDesigner", "Blender", "Fusion 360", "MR/VR"],
  projects: designs.map((work) => ({ ...work, image: work.figures[0].src })),
  experience: research.map((work) => ({ ...work, image: work.figures[0].src })),
  education: [
    {
      school: "ShanghaiTech University",
      degree:
        "B.Eng. in Computer Science and Technology (Major), Minor in Interaction Design",
      dateRange: "2023 - Present",
      achievements: [
        "Currently a junior undergraduate student",
        "GPA: 3.6/4.0, ranked in the top 30%",
        "Teaching Assistant for Design Thinking and VR Studio courses",
        "Undergraduate researcher at ViSeer Lab",
      ],
    },
    {
      school: "University of California, Berkeley",
      degree: "Exchange Student",
      dateRange: "Fall 2025",
      achievements: [
        "GPA: 4.0/4.0",
        "Participated in research at the Berkeley Morphing Matter Lab",
      ],
    },
  ],
};

export const workGroups = [
  { id: "research", name: "Research", items: research },
  { id: "design", name: "Design", items: designs },
].filter((group) => group.items.length > 0);

export function urlFor(path: string) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return path.startsWith("/") ? base + path : path;
}
