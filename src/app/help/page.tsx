import type { Metadata } from "next";
import Link from "next/link";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Help",
  description:
    "WeldAtlas help hotline and live chat for general welding questions, with a reminder to call emergency services first.",
};

export default function HelpPage() {
  const hotline = process.env.HELP_HOTLINE?.trim() || "";
  const hours = process.env.HELP_HOURS?.trim() || "";
  const email =
    process.env.HELP_EMAIL?.trim() ||
    process.env.ADMIN_EMAIL?.trim() ||
    "saltsalt8791@gmail.com";
  const chatId = process.env.NEXT_PUBLIC_SPARROWDESK_WIDGET_ID?.trim() || "";
  const telHref = hotline.replace(/[^+\d]/g, "");

  return (
    <div className="container" style={{ maxWidth: 820 }}>
      <div className="page-head">
        <span className="eyebrow">Help</span>
        <h1>Help hotline and live chat</h1>
        <p className="lede">
          Talk to Salt or a veteran welder about welding questions, alloys, symbols and shop
          problems. For learning and general guidance only.
        </p>
      </div>

      <section
        className="block"
        style={{
          border: "1px solid #7a3b1c",
          background: "rgba(255, 122, 24, 0.08)",
          borderRadius: 14,
          padding: "14px 16px",
          marginBottom: 22,
        }}
      >
        <h2 style={{ marginTop: 0, fontSize: "1.05rem" }}>Not for emergencies</h2>
        <p style={{ margin: 0, color: "#d5dde2" }}>
          If someone is hurt, trapped, or there is a fire, gas leak or other danger, call your local
          emergency number first. WeldAtlas help cannot send rescue or medical help. For code work,
          pressure work and safety-critical parts, use a qualified welder and an approved procedure.
        </p>
      </section>

      <div className="grid cols-2">
        <section className="card">
          <span className="badge badge-accent" style={{ marginBottom: 10 }}>
            Hotline
          </span>
          <h2 style={{ marginTop: 0, fontSize: "1.15rem" }}>Phone hotline</h2>
          {hotline ? (
            <>
              <p style={{ margin: "0 0 6px" }}>
                <a
                  href={`tel:${telHref}`}
                  style={{
                    display: "inline-block",
                    fontSize: "1.35rem",
                    fontWeight: 800,
                    color: "#ffb347",
                    textDecoration: "none",
                  }}
                >
                  {hotline}
                </a>
              </p>
              <p className="muted small" style={{ margin: "0 0 10px" }}>
                {hours || "Hours are shown here when they are set."}
              </p>
            </>
          ) : (
            <p className="muted small" style={{ margin: "0 0 10px" }}>
              The hotline number is not set yet. It will be shown here as soon as a number is
              connected.
            </p>
          )}
          <p className="small" style={{ margin: 0, color: "#d5dde2" }}>
            Phone answers are general guidance from a welder. They are not a welding procedure
            and not code approval.
          </p>
        </section>

        <section className="card">
          <span className="badge badge-accent" style={{ marginBottom: 10 }}>
            Live chat
          </span>
          <h2 style={{ marginTop: 0, fontSize: "1.15rem" }}>Chat with Salt or a veteran welder</h2>
          {chatId ? (
            <>
              <p style={{ margin: "0 0 10px", color: "#d5dde2" }}>
                Live chat is on. Tap the chat button at the bottom corner of the screen to send a
                message. You can leave the tab and come back to read the reply.
              </p>
              <p className="muted small" style={{ margin: 0 }}>
                If no one is online right now, leave your question and email and the team will
                answer when they are back.
              </p>
            </>
          ) : (
            <>
              <p style={{ margin: "0 0 10px", color: "#d5dde2" }}>
                Live chat is not switched on yet. It is coming soon.
              </p>
              <p className="muted small" style={{ margin: 0 }}>
                Until then, send a question by email and Salt will answer.
              </p>
            </>
          )}
        </section>
      </div>

      <section className="block" style={{ marginTop: 24 }}>
        <h2>Send a question by email</h2>
        <p style={{ marginTop: 0 }}>
          You can always reach Salt by email at{" "}
          <a href={`mailto:${email}`} style={{ color: "#ffb347", fontWeight: 700 }}>
            {email}
          </a>
          . Include the metal, the process (stick, MIG, TIG or flux-cored) and a photo if you can.
        </p>
      </section>

      <section className="block">
        <h2>What help can do</h2>
        <ul className="plain-list">
          <li>Explain an alloy, a filler metal or a starting setting in the app.</li>
          <li>Help you read a weld symbol, a drawing note or a procedure.</li>
          <li>Suggest what to check first for a common defect like porosity or undercut.</li>
          <li>Point you to a guide or a tip in WeldAtlas.</li>
        </ul>
        <h2 style={{ marginTop: 18 }}>What help cannot do</h2>
        <ul className="plain-list">
          <li>Approve a procedure, a weld or a part for code work.</li>
          <li>Replace your site rules, your inspector or your training.</li>
          <li>Handle emergencies. Call your local emergency number.</li>
        </ul>
      </section>

      <p className="small muted" style={{ marginTop: 20 }}>
        New to the app? Start with the <Link href="/learn">Learn guides</Link> or look up a metal in
        the <Link href="/alloys">alloy library</Link>.
      </p>
    </div>
  );
}
