import type { Metadata } from "next";
import DroneScene from "./drone-scene";
import "./drone.css";

export const metadata: Metadata = {
  title: "Aero X1 — Drone Lab",
  description: "Explore a colorful, interactive 3D quadcopter.",
};

export default function DronePage() {
  return <DroneScene />;
}
