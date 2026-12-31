import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Support WeldAtlas" };

type Plan = {
  key: string;
  name: string;
  price: string;
  period: string;
  note: string;
  cta: string;
  link: string | undefined;
};

function getPlans(): Plan[] {
  return [
    {
      key: "monthly",
      name: "Monthly",
      price: "$9",
      period: "per month",
      note: "Cancel at any time. Pay month by month.",
      cta: "Subscribe monthly",
      link: process.env.POLAR_MONTHLY_URL?.trim() || undefined,
    },
    {
      key: "yearly",
      name: "Yearly",
      price: "$79",
      period: "per year",
      note: "Best value. One payment for 12 months. Save $29 a year.",
      cta: "Subscribe yearly",
      link: process.env.POLAR_YEARLY_URL?.trim() || undefined,
    },
  ];
}

export default function SupportPage() {
  const plans = getPlans();
  const anyMissing = plans.some((p) => !p.link);

  return (
    <div className="container">
      <div className="page-head">
        <span className="eyebrow">Support</span>
        <h1>Keep WeldAtlas online</h1>
        <p className="lede">
          WeldAtlas is free to read for everyone. A paid plan helps to pay for the hosting and for
          new alloy pages, guides and tips. Pick the plan that is good for you.
        </p>
      </div>

      {anyMissing && (
        <div className="notice notice-warn" style={{ marginBottom: 18 }}>
          <strong>Checkout link is not set yet.</strong> The plan buttons work when the two Polar
          checkout links are added in the Render environment variables:{" "}
          <code>POLAR_MONTHLY_URL</code> and <code>POLAR_YEARLY_URL</code>.
        </div>
      )}

      <div className="grid cols-2">
        {plans.map((plan) => (
          <div className="card" key={plan.key}>
            <span className="badge badge-accent">{plan.name}</span>
            <h2 style={{ marginTop: 12, marginBottom: 4 }}>
              {plan.price} <span className="muted small">{plan.period}</span>
            </h2>
            <p className="muted">{plan.note}</p>
            {plan.link ? (
              <a
                className="btn btn-primary"
                href={plan.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                {plan.cta}
              </a>
            ) : (
              <button className="btn btn-primary" type="button" disabled>
                {plan.cta}
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="card" style={{ marginTop: 20 }}>
        <h3>How it works</h3>
        <ul className="plain-list muted">
          <li>Payment is safe and handled by Polar. WeldAtlas never sees your card number.</li>
          <li>A Polar checkout page opens in a new tab. Finish the payment there.</li>
          <li>You can cancel your plan at any time from the link in your Polar receipt email.</li>
        </ul>
        <p className="small faint" style={{ margin: 0 }}>
          Questions about a payment? Contact the WeldAtlas admin at saltsalt8791@gmail.com.
        </p>
      </div>
    </div>
  );
}
