import { Key } from "readline";

export type Project = {
  id: Key | null | undefined;
  title: string;
  description: string;
  stack: string[];
  type: "featured" | "standard";
  linkLabel: string;
  link: string;
};

export const projects: Project[] = [
  {
    title: "Smart Delivery – Android Delivery Application",
    description: "A full delivery management platform that tracks orders in real time, simplifies dispatching, and keeps customers updated throughout the journey.",
    stack: ["Kotlin", "MVVM", "Clean Architecture", "Firebase", "REST APIs"],
    type: "featured",
    linkLabel: "View Case Study",
    link: "/#case-study",
    id: undefined
  },
  {
    title: "FinTrack Mobile",
    description: "A finance companion app that helps users categorize spending, set budgets, and stay on top of monthly goals.",
    stack: ["Kotlin", "Room", "Coroutines", "Material 3"],
    type: "standard",
    linkLabel: "View Project",
    link: "/projects",
    id: undefined
  },
  {
    title: "FitPulse Trainer",
    description: "A workout planner that syncs routines across devices and delivers personalized progress insights.",
    stack: ["Java", "Firebase", "Analytics", "Notifications"],
    type: "standard",
    linkLabel: "View Project",
    link: "/projects",
    id: undefined
  }
];
