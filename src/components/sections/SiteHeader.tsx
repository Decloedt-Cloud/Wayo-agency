"use client";

import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/client/ThemeToggle";
import type { Ui } from "@/lib/copy";
import { localePath, type Locale } from "@/lib/locale";
import type { Theme } from "@/lib/theme";

export function SiteHeader({ ui, theme, locale }: { ui: Ui; theme: Theme; locale: Locale }) {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
  const home = localePath(locale, "/");
  const floated = pathname !== home;
  return (
    <header className={floated ? "site-header is-card" : "site-header"}>
      <div className="wrap site-bar">
        <a className="brand" href={home}>
          <span className="serif">Wayo</span>
          <span className="mono faint">Agency</span>
        </a>
        <nav className="nav mono" aria-label={ui.navLabel}>
          <a className="link" href={`${home}#constat`}>{ui.nav.constat}</a>
          <a className="link" href={`${home}#methode`}>{ui.nav.method}</a>
          <a className="link" href={`${home}#offres`}>{ui.nav.offers}</a>
          <a className="link" href={`${home}#faq`}>{ui.nav.faq}</a>
        </nav>
        <div className="site-tools">
          <ThemeToggle current={theme} light={ui.themeLight} dark={ui.themeDark} label={ui.themeLabel} />
          <a className="btn" href={`${home}#contact`}>{ui.book}</a>
        </div>
      </div>
    </header>
  );
}
