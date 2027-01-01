import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "WeldAtlas Shop" };

type Item = {
  key: string;
  name: string;
  price: string;
  note: string;
  cta: string;
  link: string | undefined;
  image?: string;
};

type Section = {
  id: string;
  title: string;
  blurb: string;
  items: Item[];
};

function env(name: string): string | undefined {
  return process.env[name]?.trim() || undefined;
}

function getSections(): Section[] {
  return [
    {
      id: "plans",
      title: "Subscriptions",
      blurb:
        "WeldAtlas is free to read for everyone. A paid plan helps to pay for hosting and for new alloy pages, guides and tips.",
      items: [
        {
          key: "monthly",
          name: "Monthly plan",
          price: "$9 / month",
          note: "Cancel at any time. Pay month by month.",
          cta: "Subscribe monthly",
          link: env("POLAR_MONTHLY_URL"),
        },
        {
          key: "yearly",
          name: "Yearly plan",
          price: "$79 / year",
          note: "Best value. One payment for 12 months. Save $29 a year.",
          cta: "Subscribe yearly",
          link: env("POLAR_YEARLY_URL"),
        },
      ],
    },
    {
      id: "merch",
      title: "WeldAtlas merchandise",
      blurb:
        "Wear the brand in the shop. Prices and sizes are shown on the checkout page.",
      items: [
        {
          key: "tshirt",
          name: "WeldAtlas T-shirt",
          price: "See checkout",
          note: "Soft cotton tee with the WeldAtlas logo.",
          cta: "Buy T-shirt",
          link: env("POLAR_MERCH_TSHIRT_URL"),
          image: "/shop/tshirt.webp",
        },
        {
          key: "hoodie",
          name: "WeldAtlas hoodie",
          price: "See checkout",
          note: "Warm hoodie for cold mornings in the shop.",
          cta: "Buy hoodie",
          link: env("POLAR_MERCH_HOODIE_URL"),
          image: "/shop/hoodie.webp",
        },
        {
          key: "cap",
          name: "WeldAtlas cap",
          price: "See checkout",
          note: "Work cap with the WeldAtlas logo.",
          cta: "Buy cap",
          link: env("POLAR_MERCH_CAP_URL"),
          image: "/shop/cap.webp",
        },
        {
          key: "stickers",
          name: "Sticker pack",
          price: "See checkout",
          note: "A set of WeldAtlas stickers for your helmet or toolbox.",
          cta: "Buy sticker pack",
          link: env("POLAR_MERCH_STICKERS_URL"),
          image: "/shop/stickers.webp",
        },
      ],
    },
  ];
}

export default function ShopPage() {
  const sections = getSections();

  return (
    <div className="container">
      <div className="page-head">
        <span className="eyebrow">Shop</span>
        <h1>WeldAtlas Shop</h1>
        <p className="lede">
          Support WeldAtlas with a subscription, or pick up some WeldAtlas merchandise for the
          shop. Payment is safe and handled by Polar. WeldAtlas never sees your card number.
        </p>
      </div>

      {sections.map((section) => (
        <section className="block" key={section.id} id={section.id}>
          <h2>{section.title}</h2>
          <p className="muted">{section.blurb}</p>
          <div className="grid cols-2">
            {section.items.map((item) => (
              <div className="card" key={item.key}>
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.name}
                    width={640}
                    height={640}
                    loading="lazy"
                    style={{
                      display: "block",
                      width: "100%",
                      height: "auto",
                      aspectRatio: "1 / 1",
                      objectFit: "cover",
                      borderRadius: 10,
                      border: "1px solid var(--line)",
                      marginBottom: 14,
                    }}
                  />
                )}
                <h3 style={{ marginBottom: 4 }}>{item.name}</h3>
                <div className="badge badge-accent" style={{ marginBottom: 10 }}>
                  {item.price}
                </div>
                <p className="muted">{item.note}</p>
                {item.link ? (
                  <a
                    className="btn btn-primary"
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.cta}
                  </a>
                ) : (
                  <span className="badge">Coming soon</span>
                )}
              </div>
            ))}
          </div>
        </section>
      ))}

      <div className="card" style={{ marginTop: 24 }}>
        <h3>How it works</h3>
        <ul className="plain-list muted">
          <li>A Polar checkout page opens in a new tab. Finish the payment there.</li>
          <li>You can cancel a subscription at any time from the link in your Polar receipt email.</li>
          <li>Merchandise is made to order and ships from the Polar store.</li>
        </ul>
        <p className="small faint" style={{ margin: 0 }}>
          Questions about an order or a payment? Contact the WeldAtlas admin at
          saltsalt8791@gmail.com.
        </p>
      </div>
    </div>
  );
}
