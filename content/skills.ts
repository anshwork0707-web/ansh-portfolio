import type { SkillGroup } from "@/types/portfolio";

export const skills: readonly SkillGroup[] = [
  { category: "AI / Machine Learning", description: "Image classification and language models, from training data to an application.", skills: ["Python", "PyTorch", "TensorFlow", "scikit-learn", "Transformers"], relatedProjects: ["zeroday", "bug-busters"], displayOrder: 1 },
  { category: "Software Engineering", description: "Interfaces, services, and connected applications.", skills: ["JavaScript", "React", "Next.js", "FastAPI", "Flask", "Node.js", "Express"], relatedProjects: ["aeris", "bug-busters"], displayOrder: 2 },
  { category: "Computer Vision", description: "Working with images, recognition, and visual understanding.", skills: ["OpenCV", "ResNet", "Albumentations", "ONNX"], relatedProjects: ["zeroday"], displayOrder: 3 },
  { category: "IoT / Embedded Systems", description: "Connecting software to sensors and physical inputs.", relatedProjects: ["land-rover", "robotic-arm"], skills: ["C++", "Arduino", "ESP32", "Raspberry Pi", "Sensors"], displayOrder: 4 },
  { category: "Robotics / Drones", description: "Hands-on builds that move beyond the screen.", skills: ["Drones", "Rovers", "Robotics", "Flight Controllers"], relatedProjects: ["drone", "land-rover"], displayOrder: 5 },
  { category: "Cloud / Infrastructure", description: "Data, deployment tools, and engineering workflows.", skills: ["SQL", "PostgreSQL", "SQLite", "MongoDB", "Supabase", "Azure", "AWS", "Docker", "Linux / WSL", "Git"], displayOrder: 6 },
];
