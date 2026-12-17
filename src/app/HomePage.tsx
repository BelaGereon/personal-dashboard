import {
  ArrowForwardRounded,
  BoltRounded,
  LockRounded,
  WidgetsRounded,
} from "@mui/icons-material";
import type { CSSProperties } from "react";
import { Link as RouterLink } from "react-router-dom";
import { toolRegistry } from "./toolRegistry";

const cardStyle: CSSProperties = {
  height: "100%",
  padding: 20,
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: 12,
  background: "rgba(255,255,255,0.025)",
};

const mutedStyle: CSSProperties = { margin: 0, color: "#a9b3c5", fontSize: 14 };

export function HomePage() {
  return (
    <main style={{ display: "flex", flexDirection: "column", gap: 32 }}>
      <section>
        <div
          style={{
            letterSpacing: "0.16em",
            fontWeight: 700,
            color: "#62f5d0",
            fontSize: 12,
          }}
        >
          YOUR PRIVATE WORKSPACE
        </div>
        <h1
          style={{
            margin: "8px 0 0",
            maxWidth: 760,
            fontSize: "clamp(32px, 5vw, 44px)",
          }}
        >
          Your personal space. <span style={{ color: "#62f5d0" }}>Your rules.</span>
        </h1>
        <p style={{ ...mutedStyle, marginTop: 12, maxWidth: 660 }}>
          A focused home for the small tools that make everyday life easier. Start with
          one useful module, then grow the workspace at your own pace.
        </p>
      </section>

      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: 16,
        }}
      >
        <article style={cardStyle}>
          <WidgetsRounded color="primary" />
          <div style={{ marginTop: 16, fontSize: 32, fontWeight: 700 }}>
            {toolRegistry.length.toString().padStart(2, "0")}
          </div>
          <div style={mutedStyle}>Registered tools</div>
        </article>
        <article style={cardStyle}>
          <LockRounded color="primary" />
          <div style={{ marginTop: 16, fontSize: 20, fontWeight: 700 }}>
            Local first
          </div>
          <div style={mutedStyle}>No account or hosted database required</div>
        </article>
        <article style={cardStyle}>
          <BoltRounded color="secondary" />
          <div style={{ marginTop: 16, fontSize: 20, fontWeight: 700 }}>Modular</div>
          <div style={mutedStyle}>Each tool owns its own domain and functionality</div>
        </article>
      </section>

      <section>
        <header
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
            marginBottom: 16,
          }}
        >
          <div>
            <h2 style={{ margin: 0, fontSize: 24 }}>Your tools</h2>
            <p style={{ ...mutedStyle, marginTop: 4 }}>
              Independent modules inside one workspace.
            </p>
          </div>
          <span
            style={{
              border: "1px solid #62f5d0",
              borderRadius: 16,
              padding: "4px 10px",
              color: "#62f5d0",
              fontSize: 12,
            }}
          >
            FOUNDATION
          </span>
        </header>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 16,
          }}
        >
          {toolRegistry.map((tool) => {
            const Icon = tool.icon;
            return (
              <RouterLink
                key={tool.id}
                to={tool.path}
                style={{ ...cardStyle, color: "inherit", textDecoration: "none" }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div
                    style={{
                      display: "grid",
                      placeItems: "center",
                      width: 44,
                      height: 44,
                      borderRadius: 10,
                      color: "#62f5d0",
                      background: "rgba(98,245,208,0.10)",
                      boxShadow: "0 0 24px rgba(98,245,208,0.10)",
                    }}
                  >
                    <Icon />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700 }}>{tool.name}</div>
                    <div style={{ fontSize: 12, color: "#62f5d0" }}>
                      {tool.status === "available" ? "FOUNDATION READY" : "PLANNED"}
                    </div>
                  </div>
                  <ArrowForwardRounded color="action" />
                </div>
                <p style={{ ...mutedStyle, marginTop: 16, minHeight: 42 }}>
                  {tool.description}
                </p>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    color: "#62f5d0",
                    fontWeight: 700,
                  }}
                >
                  Open tool
                  <ArrowForwardRounded fontSize="small" />
                </div>
              </RouterLink>
            );
          })}
        </div>
      </section>

      <aside
        style={{
          border: "1px solid rgba(167,139,250,0.2)",
          borderRadius: 12,
          padding: 24,
          background:
            "linear-gradient(115deg, rgba(167,139,250,0.07), rgba(98,245,208,0.035))",
        }}
      >
        <h2 style={{ margin: 0, fontSize: 20 }}>Built to grow with you</h2>
        <p style={{ ...mutedStyle, marginTop: 8 }}>
          New tools are added through a registry. Shared platform services stay separate
          from feature-specific business logic, so one module can evolve without
          coupling the others to it.
        </p>
      </aside>
    </main>
  );
}
