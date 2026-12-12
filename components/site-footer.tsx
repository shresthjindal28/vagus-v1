import { League_Spartan } from "next/font/google";
import Link from "next/link";
import { footerModel } from "@/lib/content/navigation";
import { site } from "@/lib/content/site";
import { routes } from "@/lib/routes";

const leagueSpartan = League_Spartan({ subsets: ["latin"], display: "swap" });
const model = footerModel();

export function SiteFooter() {
  return (
    <footer className={`site-footer ${leagueSpartan.className}`}>
      <div className="site-footer__invitation">
        <div>
          <p className="site-footer__label">Let’s build together</p>
          <h2>
            Smarter energy.
            <br />
            Starts with a conversation.
          </h2>
        </div>
        <Link href={routes.contact} className="site-footer__cta">
          {site.consultationCta}<span aria-hidden="true">↗</span>
        </Link>
      </div>

      <div className="site-footer__top">
        <div className="site-footer__brand">
          <Link href={routes.home} aria-label="Vagus Energy home">
            VAGUS <span>ENERGY</span>
          </Link>
          <p>{site.positioning}</p>
        </div>

        <nav aria-label="Footer links">
          <p className="site-footer__label">Explore</p>
          <ul>
            {model.company.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-footer__connect">
          <p className="site-footer__label">Find us</p>
          <address>
            {site.contact.address[0]}
            <br />
            {site.contact.address[1]}
            <br />
            {site.contact.address[2]}
          </address>
          <a href={`mailto:${site.contact.email}`}>{site.contact.email} ↗</a>
          <a href={site.contact.phoneHref}>{site.contact.phone}</a>
        </div>
      </div>

      <p className="site-footer__accreditations">ABN {site.abn}</p>

      <div className="site-footer__bottom">
        <p>© 2026 Vagus Energy</p>
        <p className="site-footer__acknowledgement">{site.acknowledgement}</p>
        <Link href="/privacy">Privacy Policy</Link>
      </div>
    </footer>
  );
}
