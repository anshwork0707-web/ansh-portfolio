import { ImageResponse } from "next/og";

export const alt = "Ansh Goyal — AI, software, IoT and robotics";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(<div style={{ width: "100%", height: "100%", background: "#080a0c", color: "#f2f1ec", display: "flex", padding: 70, flexDirection: "column", justifyContent: "space-between" }}><div style={{ display: "flex", fontSize: 18, letterSpacing: 5, color: "#a6bcd3" }}>ENGINEERING / AI / ROBOTICS</div><div style={{ display: "flex", flexDirection: "column", fontSize: 112, letterSpacing: -7, lineHeight: 1 }}><span>ANSH</span><span style={{ color: "#8d99a7" }}>GOYAL</span></div><div style={{ display: "flex", borderTop: "1px solid #29333f", paddingTop: 24, fontSize: 25 }}>Intelligent software. Machines beyond the screen.</div></div>, size);
}
