import {
  SiInstagram,
  SiFlutter,
  SiPhp,
  SiLaravel,
  SiEclipseide,
  SiReact,
  SiNextdotjs,
  SiJavascript,
  SiCplusplus,
  SiHtml5,
  SiCss,
  SiAndroidstudio,
  SiGithub,
  SiGitlab,
  SiFigma,
  SiTrello,
  SiJira,
} from "@icons-pack/react-simple-icons";

export const email = "fwzfhmy@gmail.com";

export const techStacks = {
  "next.js": "/icons/Next.js.svg",
  firebase: "/icons/Firebase.svg",
  flutter: "/icons/Flutter.svg",
  html: "/icons/HTML5.svg",
  javascript: "/icons/JavaScript.svg",
  laravel: "/icons/Laravel.svg",
  mysql: "/icons/MySQL.svg",
  "node.js": "/icons/Node.js.svg",
  php: "/icons/PHP.svg",
  react: "/icons/React.svg",
  "tailwind css": "/icons/Tailwind CSS.svg",
  typescript: "/icons/TypeScript.svg",
};

/**
 * Resolve a free-form stack label ("Node JS", "node.js", "Tailwind CSS") to a
 * local brand SVG in /public/icons. Returns undefined when we have no icon for
 * it, so chips can fall back to a text-only pill.
 */
export function techIcon(name: string): string | undefined {
  const key = name.toLowerCase().replace(/[\s._-]/g, "");
  const aliases: Record<string, keyof typeof techStacks> = {
    nextjs: "next.js",
    next: "next.js",
    nodejs: "node.js",
    node: "node.js",
    tailwindcss: "tailwind css",
    tailwind: "tailwind css",
    reactnative: "react",
    firebase: "firebase",
    flutter: "flutter",
    html: "html",
    javascript: "javascript",
    laravel: "laravel",
    mysql: "mysql",
    php: "php",
    react: "react",
    typescript: "typescript",
  };
  const mapped = aliases[key];
  return mapped ? techStacks[mapped] : undefined;
}

export const keywords = [
  "youmi",
  "flutter",
  "business websites",
  "rakuten",
  "inventory",
  "laravel",
  "delivery",
  "note",
  "system",
  "printing",
  "billing",
  "management",
  "elder",
  "companion",
  "booking",
  "app",
  "learning",
  "project",
  "lifecycle",
  "php",

  "firebase",
  "customer management system",
  "html",
  "css",
  "javascript",
  "mysql",
];

export const skills = {
  programming: [
    { name: "Dart (Flutter)", icon: SiFlutter },
    { name: "PHP", icon: SiPhp },
    { name: "Laravel", icon: SiLaravel },
    { name: "Java (Android)", icon: SiEclipseide },
    { name: "React", icon: SiReact },
    { name: "Next.js", icon: SiNextdotjs },
    { name: "JavaScript", icon: SiJavascript },
    { name: "C++", icon: SiCplusplus },
    { name: "HTML", icon: SiHtml5 },
    { name: "CSS", icon: SiCss },
  ],
  tools: [
    { name: "VS Code", icon: null },
    { name: "Android Studio", icon: SiAndroidstudio },
    { name: "Visual Studio", icon: null },
    { name: "GitHub", icon: SiGithub },
    { name: "GitLab", icon: SiGitlab },
    { name: "Figma", icon: SiFigma },
    { name: "Adobe XD", icon: null },
    { name: "Trello", icon: SiTrello },
    { name: "Jira", icon: SiJira },
    { name: "MS Office", icon: null },
    { name: "Premiere Pro", icon: null },
    { name: "Photoshop", icon: null },
    { name: "Illustrator", icon: null },
  ],
  soft: [
    { name: "System Analysis" },
    { name: "User Acceptance Testing" },
    { name: "System Documentation" },
    { name: "Project Management" },
    { name: "Collaboration" },
  ],
  languages: [
    { name: "Malay (Native)", icon: () => <>🇲🇾</> },
    { name: "English (Bilingual)", icon: () => <>🇬🇧</> },
  ],
};
