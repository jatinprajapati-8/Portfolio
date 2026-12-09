import {
  Atom,
  Braces,
  Database,
  Flame,
  KeyRound,
  Radio,
  Server,
  ShieldCheck,
  Smartphone,
  Workflow,
  Wind,
  Bell
} from "lucide-react";

export const skillCategories = [
  {
    name: "Programming Languages",
    skills: [
      { name: "JavaScript", icon: Braces },
      { name: "TypeScript", icon: Braces },
      { name: "Java", icon: Braces },
    ],
  },
  {
    name: "Frontend Development",
    skills: [
      { name: "React.js", icon: Atom },
      { name: "Tailwind CSS", icon: Wind },
      { name: "HTML5", icon: Braces },
      { name: "CSS3", icon: Wind },
    ],
  },
  {
    name: "Backend Development",
    skills: [
      { name: "Node.js", icon: Server },
      { name: "Express.js", icon: Workflow },
      { name: "REST APIs", icon: Workflow },
      { name: "JWT", icon: ShieldCheck },
      { name: "Socket.IO", icon: Radio },
    ],
  },
  {
    name: "Mobile App Development",
    skills: [
      { name: "React Native", icon: Smartphone },
      { name: "React Navigation", icon: Workflow },
      { name: "Redux Toolkit", icon: Workflow },
      { name: "AsyncStorage", icon: Database },
      { name: "Push Notifications", icon: Bell },
    ],
  },
  {
    name: "Databases & Tools",
    skills: [
      { name: "MySQL", icon: Database },
      { name: "MongoDB", icon: Database },
      { name: "Firebase", icon: Flame },
      { name: "Google Auth", icon: KeyRound },
    ],
  },
];