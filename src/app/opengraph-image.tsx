import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const alt = "Shivam Soni — AI Engineer";

export default function Image() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", width: "100%", height: "100%", background: "#fafafb", color: "#191b22", padding: 76, justifyContent: "space-between" }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30, color: "#3865da" }}>
        <span>shivamsoni.me</span><span>Indore, India</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 118, letterSpacing: "-5px" }}>Shivam Soni</div>
        <div style={{ fontSize: 52, color: "#3865da" }}>AI Engineer</div>
      </div>
      <div style={{ fontSize: 32, color: "#474c57" }}>AI agents · MCP tools · Production workflows · Web3</div>
    </div>, size
  );
}
