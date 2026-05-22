import Image from "next/image";
import Link from "next/link";
import { navigation, services, site } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="page-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Image
              className="footer-logo"
              src="/logo2.png"
              alt={site.name}
              width={150}
              height={48}
            />
            <p>
              {site.fullName}. Software development, UI/UX, infrastructure,
              cyber security, and cyber academy services for growing teams.
            </p>
          </div>

          <div className="footer-column">
            <span>Navigation</span>
            <div className="footer-links">
              {navigation.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="footer-column">
            <span>Services</span>
            <div className="footer-links">
              {services.map((service) => (
                <Link key={service.slug} href={`/services/${service.slug}`}>
                  {service.navLabel}
                </Link>
              ))}
            </div>
          </div>

          <div className="footer-column">
            <span>Office</span>
            <address>
              {site.address.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </address>
            <a className="footer-email" href={`mailto:${site.contactEmail}`}>
              {site.contactEmail}
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 {site.name}. All rights reserved.</span>
          <span>{site.fullName}</span>
        </div>
      </div>
    </footer>
  );
}
