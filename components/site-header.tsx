"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ServiceIcon } from "@/components/service-icon";
import { navigation, services, site } from "@/lib/site-data";

export function SiteHeader() {
  const pathname = usePathname();
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const mobileNavRef = useRef<HTMLDetailsElement | null>(null);
  const isServicesActive = pathname.startsWith("/services");

  useEffect(() => {
    setIsServicesOpen(false);

    if (mobileNavRef.current) {
      mobileNavRef.current.open = false;
    }
  }, [pathname]);

  return (
    <header className="site-header">
      <div className="container">
        <Link href="/" className="brand" aria-label={site.name}>
          <div className="brand-mark">
            <Image src="/logo.png" alt="" width={44} height={44} priority />
          </div>
        </Link>

        <nav className="site-nav" aria-label="Primary">
          {navigation.map((item) => (
            item.href === "/services" ? (
              <div
                className={`nav-dropdown ${isServicesOpen ? "is-open" : ""} ${isServicesActive ? "is-active" : ""}`}
                key={item.href}
                onMouseEnter={() => setIsServicesOpen(true)}
                onMouseLeave={() => setIsServicesOpen(false)}
              >
                <button
                  className={`nav-dropdown-trigger ${isServicesActive ? "is-active" : ""}`}
                  type="button"
                  aria-expanded={isServicesOpen}
                  aria-controls="services-menu"
                  onClick={() => setIsServicesOpen((open) => !open)}
                >
                  {item.label}
                </button>
                <div
                  className="nav-dropdown-panel"
                  id="services-menu"
                  aria-label="Services menu"
                >
                  <div className="dropdown-intro">
                    <span>Core services</span>
                    <strong>Choose a capability</strong>
                  </div>
                  {services.map((service) => (
                    <Link
                      className="dropdown-service"
                      href={`/services/${service.slug}`}
                      key={service.slug}
                      onClick={() => setIsServicesOpen(false)}
                    >
                      <ServiceIcon icon={service.icon} />
                      <span>
                        <strong>{service.navLabel}</strong>
                        <small>{service.summary}</small>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={pathname === item.href ? "is-active" : ""}
                aria-current={pathname === item.href ? "page" : undefined}
              >
                {item.label}
              </Link>
            )
          ))}
        </nav>

        <div className="nav-actions">
          <Link className="button-secondary" href="/contact">
            Talk to us
          </Link>
        </div>

        <details className="mobile-nav" ref={mobileNavRef}>
          <summary aria-label="Open navigation">Menu</summary>
          <div className="mobile-nav-panel">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => {
                  if (mobileNavRef.current) {
                    mobileNavRef.current.open = false;
                  }
                }}
              >
                {item.label}
              </Link>
            ))}
            <div className="mobile-service-list">
              {services.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  onClick={() => {
                    if (mobileNavRef.current) {
                      mobileNavRef.current.open = false;
                    }
                  }}
                >
                  {service.navLabel}
                </Link>
              ))}
            </div>
            <Link
              className="button"
              href="/contact"
              onClick={() => {
                if (mobileNavRef.current) {
                  mobileNavRef.current.open = false;
                }
              }}
            >
              Talk to us
            </Link>
          </div>
        </details>
      </div>
    </header>
  );
}
