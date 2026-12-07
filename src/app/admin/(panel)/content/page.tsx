import { asc } from "drizzle-orm";
import { createFaq, moveFaq, toggleFaq, updateOffer, updateSettings } from "../../actions";
import { getDb } from "@/lib/db";
import { faqItems, offers, siteSettings } from "@/lib/schema";

export default async function ContentPage() {
  const db = getDb();
  const offerRows = await db.select().from(offers).orderBy(asc(offers.position));
  const faqRows = await db.select().from(faqItems).orderBy(asc(faqItems.position));
  const [settings] = await db.select().from(siteSettings).limit(1);

  return (
    <>
      <h1 className="serif" style={{ fontSize: 56, margin: 0 }}>Content</h1>
      {offerRows.map((offer) => (
        <form key={offer.id} action={updateOffer} style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 28, borderTop: "1px solid var(--line)", paddingTop: 20 }}>
          <input type="hidden" name="id" value={offer.id} />
          <p className="mono accent">{offer.slug}</p>
          <input className="field" name="name" defaultValue={offer.name} aria-label="Name" />
          <input className="field" name="shortLabel" defaultValue={offer.shortLabel} aria-label="Short label" />
          <input className="field" name="shortDescription" defaultValue={offer.shortDescription} aria-label="Short description" />
          <textarea className="field" name="description" defaultValue={offer.description} aria-label="Description" />
          <textarea className="field" name="includes" defaultValue={offer.includes.join("\n")} aria-label="Includes, one item per line" />
          <input className="field" name="priceLabel" defaultValue={offer.priceLabel ?? ""} aria-label="Price" placeholder="Price, empty = on request" />
          <input className="field" name="delayLabel" defaultValue={offer.delayLabel ?? ""} aria-label="Timeline" placeholder="Timeline, empty = on request" />
          <label><input type="checkbox" name="published" defaultChecked={offer.published} /> Published</label>
          <button className="btn" type="submit">Save offer</button>
        </form>
      ))}
      <h2 className="serif" style={{ fontSize: 40, marginTop: 48 }}>FAQ</h2>
      {faqRows.map((item) => (
        <div key={item.id} style={{ borderTop: "1px solid var(--line)", padding: "16px 0" }}>
          <p className="serif" style={{ fontSize: 28, margin: 0 }}>{item.question}</p>
          <p className="muted">{item.answer}</p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <form action={moveFaq}><input type="hidden" name="id" value={item.id} /><input type="hidden" name="direction" value="up" /><button className="btn" type="submit">Move up</button></form>
            <form action={moveFaq}><input type="hidden" name="id" value={item.id} /><input type="hidden" name="direction" value="down" /><button className="btn" type="submit">Move down</button></form>
            <form action={toggleFaq}>
              <input type="hidden" name="id" value={item.id} />
              <input type="hidden" name="published" value={String(item.published)} />
              <button className="btn" type="submit">{item.published ? "Unpublish" : "Publish"}</button>
            </form>
          </div>
        </div>
      ))}
      <form action={createFaq} style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 16 }}>
        <input className="field" name="question" aria-label="Question" placeholder="Question" />
        <textarea className="field" name="answer" aria-label="Answer" placeholder="Answer" />
        <button className="btn" type="submit">Add a question</button>
      </form>
      <h2 className="serif" style={{ fontSize: 40, marginTop: 48 }}>Settings</h2>
      <form action={updateSettings} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <input className="field" name="contactEmail" defaultValue={settings?.contactEmail ?? ""} aria-label="Contact email" placeholder="Contact email" />
        <input className="field" name="bookingUrl" defaultValue={settings?.bookingUrl ?? ""} aria-label="Booking URL" placeholder="Booking URL" />
        <input className="field" name="legalName" defaultValue={settings?.legalName ?? ""} aria-label="Legal name" placeholder="Legal name" />
        <textarea className="field" name="legalAddress" defaultValue={settings?.legalAddress ?? ""} aria-label="Address" placeholder="Address" />
        <input className="field" name="legalId" defaultValue={settings?.legalId ?? ""} aria-label="Legal identifier" placeholder="Legal identifier" />
        <button className="btn" type="submit">Save settings</button>
      </form>
    </>
  );
}
