import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ArrowUp, ArrowUpRight, Clock, Facebook, Instagram, Mail, MapPin, Menu, Phone, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { serviceTimes, site, contactContent } from "@/data/site";

type ImageRatio = "4:3" | "3:2" | "16:9" | "1:1" | "3:4" | "2:3";

export function ImagePlaceholder({
  ratio = "4:3",
  label,
  alt,
  shape = "rect",
  className = "",
  src,
  loading = "lazy",
}: {
  ratio?: ImageRatio;
  label: string;
  alt: string;
  shape?: "rect" | "arch";
  className?: string;
  src?: string;
  loading?: "eager" | "lazy";
}) {
  if (src) {
    return (
      <div
        className={`image-placeholder image-placeholder--${shape} ${className}`.trim()}
        data-ratio={ratio}
      >
        <img alt={alt} className="image-placeholder__photo" loading={loading} src={src} />
      </div>
    );
  }

  return (
    <div
      aria-label={alt}
      className={`image-placeholder image-placeholder--${shape} ${className}`.trim()}
      data-ratio={ratio}
      role="img"
    >
      <span className="image-placeholder__rule" aria-hidden="true" />
      <span className="image-placeholder__caption">{label}</span>
    </div>
  );
}

export function CrossMark() {
  return (
    <span className="cross-mark" aria-hidden="true">
      <span />
      <span />
    </span>
  );
}

function ChurchLogo({ compact = false }: { compact?: boolean }) {
  return (
    <Link aria-label={`${site.name} home`} className={`church-logo${compact ? " church-logo--compact" : ""}`} to="/">
      <CrossMark />
      <span>{site.name}</span>
    </Link>
  );
}

function NavItems({ onNavigate }: { onNavigate?: () => void }) {
  const { pathname } = useLocation();
  return (
    <>
      {site.navLinks.map((item) => (
        <Link
          aria-current={pathname === item.to ? "page" : undefined}
          className="nav-link"
          key={item.to}
          onClick={onNavigate}
          to={item.to}
        >
          {item.label}
        </Link>
      ))}
    </>
  );
}

export function SiteHeader() {
  const { pathname } = useLocation();
  const [compact, setCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const updateScrollState = () => setCompact(window.scrollY > 80);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const menu = menuRef.current;
    const firstItem = menu?.querySelector<HTMLElement>("a, button");
    firstItem?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !menu) return;
      const items = Array.from(menu.querySelectorAll<HTMLElement>("a, button"));
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className={`site-header${compact ? " site-header--compact" : ""}`}>
      <div className="site-header__inner">
        <nav aria-label="Main navigation" className="desktop-nav desktop-nav--left">
          {site.navLinks.slice(0, 2).map((item) => (
            <Link
              aria-current={pathname === item.to ? "page" : undefined}
              className="nav-link"
              key={item.to}
              to={item.to}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <ChurchLogo compact={compact} />

        <nav aria-label="More navigation" className="desktop-nav desktop-nav--right">
          {site.navLinks.slice(2).map((item) => (
            <Link
              aria-current={pathname === item.to ? "page" : undefined}
              className="nav-link"
              key={item.to}
              to={item.to}
            >
              {item.label}
            </Link>
          ))}
          <Button asChild className="site-button site-button--give" variant="default">
            <Link to="/give">Give</Link>
          </Button>
        </nav>

        <div className="mobile-header-actions">
          <Button asChild className="site-button site-button--give" variant="default">
            <Link to="/give">Give</Link>
          </Button>
          <Button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            ref={menuButtonRef}
            size="icon"
            variant="ghost"
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </div>

      {menuOpen && (
        <nav aria-label="Mobile navigation" className="mobile-nav" ref={menuRef}>
          <NavItems onNavigate={() => setMenuOpen(false)} />
        </nav>
      )}
    </header>
  );
}

function GiveInvitation() {
  return (
    <section aria-labelledby="give-invitation-title" className="give-invitation">
      <p className="give-invitation__scripture">“{site.scriptureLine}”</p>
      <p className="give-invitation__citation">{site.scriptureCitation}</p>
      <h2 className="give-invitation__title" id="give-invitation-title">A little generosity goes a long way.</h2>
      <p className="give-invitation__copy">Your kindness helps make this a place of welcome and care.</p>
      <Button asChild className="site-button site-button--primary">
        <Link to="/give">Give now <ArrowUpRight aria-hidden="true" /></Link>
      </Button>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="footer-welcome">
          <div>
            <p className="footer-welcome__eyebrow">Come as you are</p>
            <p className="footer-welcome__title">There is a seat saved for <em>you</em> this Sunday.</p>
          </div>
          <Link className="footer-welcome__cta" to="/contact">
            Plan your visit <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
        <div className="footer-grid">
          <div className="footer-brand">
            <Link className="footer-brand__name" to="/">{site.name}</Link>
            <p>{site.mission}</p>
            <div className="footer-socials" aria-label="Social media">
              {site.socialLinks.map((item) => {
                const Icon = item.label === "Instagram" ? Instagram : Facebook;
                return (
                  <a aria-label={item.label} href={item.href} key={item.label}>
                    <Icon aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>
          <div className="footer-column">
            <h2>Explore</h2>
            <ul>
              {site.pageLinks.map((item) => (
                <li key={item.to}><Link to={item.to}>{item.label}</Link></li>
              ))}
            </ul>
          </div>
          <div className="footer-column">
            <h2>Gather with us</h2>
            <ul className="footer-services">
              {serviceTimes.map((service) => (
                <li key={service.day}>
                  <Clock aria-hidden="true" />
                  <span className="footer-services__day">{service.day}</span>
                  <span className="footer-services__time">{service.time}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-column">
            <h2>Keep in touch</h2>
            <ul className="footer-contact">
              <li><MapPin aria-hidden="true" /><span>{contactContent.address}</span></li>
              <li><Phone aria-hidden="true" /><a href={`tel:${contactContent.phone.replace(/[^+\d]/g, "")}`}>{contactContent.phone}</a></li>
              <li><Mail aria-hidden="true" /><a href={`mailto:${contactContent.email}`}>{contactContent.email}</a></li>
            </ul>
          </div>
        </div>
        <p aria-hidden="true" className="footer-wordmark">{site.name}</p>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <span className="footer-bottom__note">{site.donationNote}</span>
          <div className="footer-bottom__links">
            {site.footerPolicy.map((item) => <a href="#" key={item}>{item}</a>)}
            <button
              aria-label="Back to top"
              className="footer-top-button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              type="button"
            >
              <ArrowUp aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function ChurchLayout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <div className="church-site">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader />
      <main id="main-content">{children}</main>
      {pathname !== "/give" && pathname !== "/" && <GiveInvitation />}
      <SiteFooter />
    </div>
  );
}