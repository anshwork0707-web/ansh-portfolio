import type { Achievement } from "@/types/portfolio";

export const achievementStats = [
  { value: "6x", label: "Hackathon wins" },
  { value: "10+", label: "Hackathons participated in" },
  { value: "10+", label: "Projects made" },
  { value: "15+", label: "Learning records to verify" },
] as const;

export const achievements: readonly Achievement[] = [
  { id: "award-story-preview", publicationStatus: "sample", title: "The moments behind the milestones", organization: "Evidence gallery preview", year: "", description: "A glimpse at the people, work, and moments behind a milestone.", image: "/photos/1ST.jpeg", alt: "Moments behind the milestones", category: "Sample · award story", link: null, displayOrder: 1 },
  { id: "build-story-preview", publicationStatus: "sample", title: "From prototype to presentation", organization: "Build journal preview", year: "", description: "A visual record of taking an idea from an early prototype to its presentation.", image: "/photos/2ND.jpeg", alt: "From prototype to presentation", category: "Sample · build journal", link: null, displayOrder: 2 },
];
