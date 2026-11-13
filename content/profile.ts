import type { Profile, SocialLink } from "@/types/portfolio";

export const profile: Profile = {
  name: "Ansh Goyal",
  displayName: "Ansh",
  location: "Alwar, Rajasthan, India",
  heroVisual: "quadrotor",
  photo: {"src": "/images/profile/ansh.webp", "alt": "Ansh Goyal with his drone and award at Dron War 1.0", "width": 1627, "height": 1800},
  biography: [
    "I’m Ansh Goyal, an engineering builder working across AI, software, IoT, and robotics.",
    "I enjoy the point where these disciplines meet: when a model becomes part of an application, a sensor becomes part of a connected system, or software begins to control something physical.",
    "My work includes software projects, computer vision, and hands-on builds with drones and rovers.",
  ],
  title: "AI & Software Engineer",
  subtitle: "IoT & Robotics Builder",
  introduction:
    "I build intelligent software and machines that work beyond the screen.",
  email: "ansh.work0707@gmail.com",
  phone: "+919653866646",
  socials: [
    { label: "GitHub", href: "https://github.com/anshwork0707-web" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/ansh-goyal-b671a437a/" },
    { label: "Instagram", href: null },
  ],
};

export const heroSocials: readonly SocialLink[] = profile.socials.filter((link) => link.label !== "Instagram");
