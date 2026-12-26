import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

const nbsp = (text: string) => text.replaceAll(" ", "\u00a0");

export const alt = "Jalal Habeeb, front-end developer at Appical";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The preview shown when the site is shared on LinkedIn, Slack, X and others.
export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "public/jalal.jpg"));
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        backgroundColor: "#1746A2",
        color: "#FAFBFC",
      }}
    >
      <svg
        viewBox="136 90 240 330"
        width={200}
        height={275}
        style={{ position: "absolute", top: 80, right: 80 }}
      >
        <path
          d="M 176 120 L 346 120 L 346 300 A 90 90 0 0 1 166 300"
          fill="none"
          stroke="#FAFBFC"
          strokeWidth="56"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="256" cy="296" r="31" fill="#FF5F1F" />
      </svg>
      <div style={{ display: "flex", alignItems: "center" }}>
        <img
          src={photoSrc}
          alt=""
          width={96}
          height={96}
          style={{ borderRadius: 48, objectFit: "cover" }}
        />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginLeft: 20,
            padding: "10px 20px",
            borderRadius: 999,
            border: "1px solid rgba(250,251,252,0.35)",
            fontSize: 26,
            color: "#FAFBFC",
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: 6,
              backgroundColor: "#FF5F1F",
              marginRight: 12,
            }}
          />
          {/* Non-breaking spaces: Satori widens some word gaps in Geist. */}
          <span>{nbsp("Currently at Appical · Amsterdam")}</span>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 88, letterSpacing: -3, lineHeight: 1 }}>
          Jalal Habeeb
        </div>
        <div
          style={{
            marginTop: 20,
            fontSize: 48,
            color: "#D0DBF3",
          }}
        >
          {nbsp("Front-end developer · React & TypeScript")}
        </div>
      </div>

      <div style={{ fontSize: 26, color: "#D0DBF3" }}>
        jalalhabeeb.vercel.app
      </div>
    </div>,
    size,
  );
}
