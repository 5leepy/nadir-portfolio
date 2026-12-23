import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";
export const alt =
  "Nadir Nahdi — IT Systems, Web & Automation Builder (Surabaya)";

export default function OpenGraphImage() {
  const portraitPath = path.join(
    process.cwd(),
    "public",
    "images",
    "nadir-portrait.jpg"
  );
  const portraitBase64 = fs.readFileSync(portraitPath).toString("base64");
  const portraitSrc = `data:image/jpeg;base64,${portraitBase64}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#FAF9F6",
          padding: 48,
          color: "#161614",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            border: "2px solid #E6E3DC",
            borderRadius: 24,
            padding: "48px 56px",
            background: "#FAF9F6",
          }}
        >
          {/* Left editorial content */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              height: "100%",
              width: 640,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: 999,
                  background: "#C2592B",
                }}
              />
              <span
                style={{
                  fontSize: 18,
                  letterSpacing: 3,
                  color: "#57564F",
                  fontWeight: 600,
                }}
              >
                SURABAYA, ID · IT SYSTEMS, WEB & AUTOMATION
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <div
                style={{
                  fontSize: 74,
                  fontWeight: 700,
                  letterSpacing: -2.5,
                  lineHeight: 1.02,
                  color: "#161614",
                }}
              >
                Nadir Nahdi
              </div>
              <div
                style={{
                  fontSize: 28,
                  lineHeight: 1.38,
                  color: "#57564F",
                }}
              >
                Solving real operational problems—across IT infrastructure, web
                apps, and practical automation.
              </div>
              <div style={{ display: "flex", gap: 10, marginTop: 6 }}>
                {["IT Infra & Ops", "Web Apps", "Automation"].map((pill) => (
                  <div
                    key={pill}
                    style={{
                      display: "flex",
                      border: "1.5px solid #D9D5CC",
                      borderRadius: 999,
                      padding: "8px 18px",
                      fontSize: 18,
                      color: "#161614",
                      background: "#FFFFFF",
                    }}
                  >
                    {pill}
                  </div>
                ))}
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                fontSize: 22,
                color: "#57564F",
              }}
            >
              <span style={{ color: "#161614", fontWeight: 600 }}>
                nadir.my.id
              </span>
              <span>·</span>
              <span>@5leepy</span>
              <span>·</span>
              <span>tech.nadir.my.id</span>
            </div>
          </div>

          {/* Right framed portrait */}
          <div
            style={{
              display: "flex",
              padding: 10,
              background: "#FFFFFF",
              border: "2px solid #E6E3DC",
              borderRadius: 20,
              width: 316,
              height: 416,
            }}
          >
            <img
              src={portraitSrc}
              width={292}
              height={392}
              style={{
                width: 292,
                height: 392,
                borderRadius: 12,
                objectFit: "cover",
                objectPosition: "top",
              }}
            />
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
