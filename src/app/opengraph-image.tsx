import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const runtime = "edge";
export const alt = "Hotepo Setonyon — AI Solutions Builder & Digital Growth Strategist";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{
        width: "100%", height: "100%", display: "flex", flexDirection: "column",
        justifyContent: "space-between", padding: "72px", color: "#F4F6FF",
        background: "radial-gradient(circle at 78% 20%, #27205A 0%, #111A35 38%, #090D1C 78%)",
        fontFamily: "Arial, sans-serif",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 24, color: "#AAB4CE" }}>
          <div style={{ width: 54, height: 54, borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg,#176BFF,#873BFF 60%,#FF465C)", fontSize: 30, fontWeight: 800, color: "white" }}>H</div>
          {site.name}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 980 }}>
          <span style={{ fontSize: 64, lineHeight: 1.08, fontWeight: 800, letterSpacing: -3 }}>
            Building ideas into <span style={{ color: "#FF7183" }}>digital products</span> &amp; creative experiences.
          </span>
          <div style={{ fontSize: 26, color: "#AAB4CE" }}>{site.title}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 19, color: "#AAB4CE" }}>
          <span>AI products · Digital growth · Storytelling</span>
          <span>hoteposetonyon.com</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
