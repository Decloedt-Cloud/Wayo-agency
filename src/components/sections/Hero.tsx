import { HeroScene } from "@/components/client/HeroScene";
import type { Ui } from "@/lib/copy";
import type { OfferRecord } from "@/lib/queries";

export function Hero({ offers, ui }: { offers: OfferRecord[]; ui: Ui }) {
  return (
    <section className="hero">
      <HeroScene labels={ui.canvas} />
      <div className="hero-veil" aria-hidden="true" />
      <div className="wrap hero-body">
        <h1 className="serif">
          <span className="hero-line"><span>{ui.hero1}</span></span>
          <span className="hero-line"><span className="accent">{ui.hero2}</span></span>
        </h1>
        <p className="hero-keyword">{ui.heroKeyword}</p>
        <div className="cols" style={{ marginTop: 28, alignItems: "flex-end" }}>
          <p className="hero-copy">{ui.heroIntro}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 18, alignItems: "center" }}>
            <a className="btn" href="#contact">{ui.bookArrow}</a>
            <a className="link" href="#offres">{ui.seeOffers}</a>
          </div>
        </div>
      </div>
      <div className="hero-band">
        <div className="wrap band-grid" style={{ borderTop: 0, background: "transparent" }}>
          {offers.map((offer) => (
            <a key={offer.slug} href="#offres">
              <span className="mono" style={{ color: "var(--accent)" }}>{String(offer.position).padStart(2, "0")}</span>
              <span className="serif name">{offer.shortLabel}</span>
              <span className="faint" style={{ fontSize: 14 }}>{offer.shortDescription}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
