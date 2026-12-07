import { getUi } from "@/lib/copy";
import { getLocale } from "@/lib/get-locale";
import { localePath } from "@/lib/locale";

export default async function NotFound() {
  const locale = await getLocale();
  const ui = getUi(locale);
  const home = localePath(locale, "/");

  return (
    <div className="not-found">
      <main id="contenu" className="not-found-main">
        <div className="wrap not-found-copy">
          <p className="mono not-found-code">404</p>
          <h1 className="serif">{ui.notFoundTitle}</h1>
          <p>{ui.notFound}</p>
          <p className="not-found-actions">
            <a className="btn" href={home}>{ui.backHome}</a>
            <a className="link" href={localePath(locale, "/#offres")}>{ui.seeOffers}</a>
          </p>
        </div>
      </main>
    </div>
  );
}
