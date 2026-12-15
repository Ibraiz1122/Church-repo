import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Facebook, Heart, Instagram, Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { serviceTimes, site, contactContent } from "@/data/site";
import { useReveal } from "@/hooks/use-reveal";

/**
 * Current path without a trailing slash. Static hosting serves pages as /about/ (a folder with
 * index.html) while routes are written as /about; comparing the raw path made the first render
 * differ from the pre-rendered HTML (React hydration error #418 on /donate/).
 */
function usePathname() {
  const { pathname } = useLocation();
  return pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
}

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
    <Link
      aria-label={`${site.name} home`}
      className={`church-logo${compact ? " church-logo--compact" : ""}`}
      to="/"
    >
      <CrossMark />
      <span>{site.name}</span>
    </Link>
  );
}

function NavItems({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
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
  const pathname = usePathname();
  const [compact, setCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Two thresholds (shrink past 80px, grow back above 40px) so small scrolls near the
    // edge do not flip the header back and forth.
    const updateScrollState = () =>
      setCompact((isCompact) => (isCompact ? window.scrollY > 40 : window.scrollY > 80));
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
            <Link to="/donate">
              <Heart aria-hidden="true" className="site-button__heart" />
              Donate
            </Link>
          </Button>
        </nav>

        <div className="mobile-header-actions">
          <Button asChild className="site-button site-button--give" variant="default">
            <Link to="/donate">
              <Heart aria-hidden="true" className="site-button__heart" />
              Donate
            </Link>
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

/** A tall, thin cross drawn in brass hairlines. */
function FooterCross({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 20 34">
      <path d="M10 1v32M3 10h14" stroke="currentColor" strokeLinecap="round" strokeWidth="1.25" />
    </svg>
  );
}

function SiteFooter() {
  const { footer } = site;
  const gatherings = serviceTimes.filter((service) =>
    (footer.gatheringDays as readonly string[]).includes(service.day),
  );

  return (
    <footer className="site-footer">
      {/* A wide, shallow arch rising out of the page, like the top of a church window. */}
      <svg
        aria-hidden="true"
        className="site-footer__arch"
        preserveAspectRatio="none"
        viewBox="0 0 1440 120"
      >
        <path className="site-footer__arch-fill" d="M0 120 C 260 8, 1180 8, 1440 120 Z" />
        <path
          className="site-footer__arch-line"
          d="M0 120 C 260 8, 1180 8, 1440 120"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <div className="site-footer__body">
        <div className="site-footer__inner">
          <div className="footer-banner">
            <div className="footer-banner__half">
              <p className="footer-banner__title">{footer.visitTitle}</p>
              <Link className="footer-button footer-button--solid" to="/contact">
                {footer.visitButton}
              </Link>
            </div>
            <div className="footer-banner__half">
              <p className="footer-banner__title">{footer.giveTitle}</p>
              <Link className="footer-button footer-button--outline" to="/donate">
                {footer.giveButton}
              </Link>
            </div>
          </div>

          <div className="footer-columns">
            <div className="footer-brand">
              <FooterCross className="footer-brand__cross" />
              <Link className="footer-brand__name" to="/">
                {site.name}
              </Link>
              <p className="footer-brand__welcome">{footer.welcome}</p>
              <div aria-label="Social media" className="footer-socials" role="group">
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
              <h2>{footer.gatheringsTitle}</h2>
              <dl className="footer-gatherings">
                {gatherings.map((service) => (
                  <div key={service.day}>
                    <dt>{service.day}</dt>
                    <dd>
                      {service.time} <span>· {service.gathering}</span>
                    </dd>
                  </div>
                ))}
              </dl>
              <address className="footer-address">{contactContent.address}</address>
            </div>

            <nav aria-label="Footer" className="footer-column">
              <h2>{footer.exploreTitle}</h2>
              <ul className="footer-links">
                {footer.exploreLinks.map((item) => (
                  <li key={item.label}>
                    <Link to={item.to} {...("hash" in item ? { hash: item.hash } : {})}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="footer-bottom">
            <FooterCross className="footer-bottom__cross" />
            <p>
              © {new Date().getFullYear()} {site.name}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function ChurchLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { hash } = useLocation();
  const mainRef = useRef<HTMLElement>(null);

  // A new page opens at the top, unless the link names a section (/ministries#charity):
  // then it opens right at that section.
  useEffect(() => {
    const target = hash ? document.getElementById(hash) : null;
    if (target) target.scrollIntoView({ block: "start", behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  useReveal(
    useCallback(() => mainRef.current, []),
    pathname,
  );

  return (
    <div className="church-site">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main-content" ref={mainRef}>
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
