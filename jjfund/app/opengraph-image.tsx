export const dynamic = "force-static";
import { ImageResponse } from "next/og";

export const alt = "Avenor Nexus — We build and back companies between the West and Asia.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#faf8f2", color: "#17130b" }}>
        <div style={{ fontSize: 28, letterSpacing: 6, color: "#1e3fd6", textTransform: "uppercase" }}>Avenor Nexus</div>
        <div style={{ fontSize: 64, lineHeight: 1.1, marginTop: 24, maxWidth: 900 }}>We build and back companies between the West and Asia.</div>
        <div style={{ fontSize: 30, marginTop: 32, color: "#5d5744" }}>Capital, venture building, GCC set-up — one accountable partner.</div>
      </div>
    ),
    { ...size }
  );
}
