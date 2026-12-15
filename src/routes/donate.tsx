import { useState, type CSSProperties } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Check,
  ClipboardList,
  Copy,
  HandHeart,
  Landmark,
  MailCheck,
  MessageCircle,
  PenLine,
  ShieldCheck,
  Church,
} from "lucide-react";

import { ChurchLayout, CrossMark } from "@/components/church-site";
import { bankDetails, contactContent, givingContent, homeContent, serviceTimes } from "@/data/site";

type BankDetails = typeof bankDetails;

/** Copies `value`; shows "Copied" for two seconds. Falls back if Clipboard API is unavailable. */
function useCopy() {
  const [copied, setCopied] = useState<string | null>(null);
  async function copy(key: string, value: string) {
    let success = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
        success = true;
      }
    } catch {
      // Fall back to legacy copy below.
    }

    if (!success) {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = value;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        success = document.execCommand("copy");
        document.body.removeChild(textarea);
      } catch {
        // Clipboard blocked: the details are still visible to copy by hand.
      }
    }

    if (success) {
      setCopied(key);
      window.setTimeout(() => setCopied((current) => (current === key ? null : current)), 2000);
    }
  }
  return { copied, copy };
}

/**
 * How to give: the church's bank details with copy buttons and three short steps. Until the
 * account and routing numbers are filled in (src/data/site.ts), it asks people to get in touch.
 */
export function BankTransferCard({ details = bankDetails }: { details?: BankDetails }) {
  const { copied, copy } = useCopy();
  const ready = details.accountNumber.trim() !== "" && details.routingNumber.trim() !== "";
  const phoneHref = `tel:${contactContent.phone.replace(/[^+\d]/g, "")}`;

  if (!ready) {
    return (
      <div className="bank-card bank-card--pending">
        <Landmark aria-hidden="true" className="bank-card__icon" />
        <div>
          <h2>Bank details are on their way</h2>
          <p>
            For transfer details, contact{" "}
            <a href={`mailto:${contactContent.email}`}>{contactContent.email}</a> or{" "}
            <a href={phoneHref}>{contactContent.phone}</a>.
          </p>
        </div>
      </div>
    );
  }

  const rows = [
    { label: "Bank", value: details.bankName, copy: false, mono: false },
    { label: "Account name", value: details.accountName, copy: true, mono: false },
    { label: "Account number", value: details.accountNumber, copy: true, mono: true },
    { label: "Routing number (ACH)", value: details.routingNumber, copy: true, mono: true },
  ];
  const allDetails = rows.map((row) => `${row.label}: ${row.value}`).join("\n");

  return (
    <div className="bank-card">
      <div className="bank-card__head">
        <Landmark aria-hidden="true" className="bank-card__icon" />
        <div className="bank-card__title">
          <p className="bank-card__kicker">Direct bank transfer</p>
          <h2>Donate by bank transfer</h2>
          <p>Send your gift straight from your own bank&rsquo;s app or website.</p>
        </div>
      </div>

      <dl className="bank-card__details">
        {rows.map((row) => (
          <div key={row.label}>
            <dt>{row.label}</dt>
            <dd>
              <span className={row.mono ? "bank-card__number" : undefined}>{row.value}</span>
              {row.copy && (
                <button
                  aria-label={copied === row.label ? `${row.label} copied` : `Copy ${row.label}`}
                  className={`copy-button${copied === row.label ? " is-copied" : ""}`}
                  onClick={() => copy(row.label, row.value)}
                  type="button"
                >
                  {copied === row.label ? (
                    <Check aria-hidden="true" />
                  ) : (
                    <Copy aria-hidden="true" />
                  )}
                  <span aria-hidden="true">{copied === row.label ? "Copied" : "Copy"}</span>
                </button>
              )}
            </dd>
          </div>
        ))}
      </dl>

      <button
        className={`copy-all${copied === "all" ? " is-copied" : ""}`}
        onClick={() => copy("all", allDetails)}
        type="button"
      >
        {copied === "all" ? <Check aria-hidden="true" /> : <ClipboardList aria-hidden="true" />}
        {copied === "all" ? "All details copied" : "Copy all details"}
      </button>

      <ol className="bank-card__steps">
        {givingContent.steps.map((step, index) => (
          <li key={step.title}>
            <span aria-hidden="true" className="bank-card__step-number">
              {index + 1}
            </span>
            <div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="bank-card__funds">
        Funds: {givingContent.funds.map((fund) => fund.label).join(" · ")}
      </p>

      <p className="bank-card__note">
        <MailCheck aria-hidden="true" />
        <span>
          Email <a href={`mailto:${contactContent.email}`}>{contactContent.email}</a> after you give
          and we&rsquo;ll send a receipt. Wire or international? Contact us first.
        </span>
      </p>
    </div>
  );
}

const assuranceIcons = { bank: ShieldCheck, receipt: MailCheck, care: HandHeart } as const;
const otherWayIcons = { person: Church, check: PenLine, talk: MessageCircle } as const;

function DonateAside() {
  return (
    <aside className="donate-aside">
      <div className="impact-card">
        <CrossMark />
        <h2>{givingContent.impactTitle}</h2>
        <ul>
          {homeContent.givingUses.map((use) => (
            <li key={use.title}>
              <div className="impact-card__row">
                <span className="impact-card__title">{use.title}</span>
                <span className="impact-card__percent">{use.percent}</span>
              </div>
              <span
                aria-hidden="true"
                className="impact-card__bar"
                style={{ "--share": use.percent } as CSSProperties}
              />
              <p>{use.description}</p>
            </li>
          ))}
        </ul>
      </div>

      <ul className="assurances">
        {givingContent.assurances.map((item) => {
          const Icon = assuranceIcons[item.id];
          return (
            <li key={item.id}>
              <Icon aria-hidden="true" />
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}

function GivePage() {
  const sunday = serviceTimes[0];
  return (
    <ChurchLayout>
      <div className="give-page">
        <div className="page-wrap">
          <div className="page-intro">
            <p className="page-intro__eyebrow">{givingContent.eyebrow}</p>
            <h1>{givingContent.title}</h1>
            <p className="page-intro__copy">{givingContent.introduction}</p>
          </div>

          <div className="donate-layout">
            <BankTransferCard />
            <DonateAside />
          </div>

          <p className="trust-note">{givingContent.trustNote}</p>

          <section aria-labelledby="other-ways-title" className="other-ways">
            <div className="section-heading section-heading--centered">
              <p className="eyebrow">More options</p>
              <h2 id="other-ways-title">{givingContent.otherWaysTitle}</h2>
            </div>
            <ul className="other-ways__grid">
              {givingContent.otherWays.map((way) => {
                const Icon = otherWayIcons[way.id];
                return (
                  <li key={way.id}>
                    <Icon aria-hidden="true" className="other-ways__icon" />
                    <h3>{way.title}</h3>
                    <p>
                      {way.id === "person"
                        ? `Bring your gift to Sunday worship at ${sunday.time}. The offering is shared during the service.`
                        : way.text}
                    </p>
                    {way.id === "talk" && (
                      <Link className="text-link" to="/contact">
                        Contact us
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="offertory-prayer">
            <h2>{givingContent.prayerTitle}</h2>
            <p>{givingContent.prayer}</p>
          </section>

          <section className="giving-faq">
            <div className="section-heading section-heading--centered">
              <p className="eyebrow">Good to know</p>
              <h2>{givingContent.faqTitle}</h2>
            </div>
            <div className="beliefs-list">
              {givingContent.faqs.map((faq) => (
                <details key={faq.question}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>
        </div>
      </div>
    </ChurchLayout>
  );
}

export const Route = createFileRoute("/donate")({
  head: () => ({
    meta: [
      { title: "Donate | Church of Innocent Sinners" },
      {
        name: "description",
        content:
          "Donate to the church by bank transfer: once or monthly, to the general fund, charity, mission, youth, or restoration.",
      },
      { property: "og:title", content: "Donate | Church of Innocent Sinners" },
      {
        property: "og:description",
        content: "Donate with a willing heart. Your gift helps us worship, care, and stay open.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GivePage,
});
