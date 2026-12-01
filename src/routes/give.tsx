import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { ChurchLayout } from "@/components/church-site";
import { givingContent, type FundId } from "@/data/site";

const CURRENCY = "$";

function formatAmount(value: number): string {
  return `${CURRENCY}${new Intl.NumberFormat("en-US").format(value)}`;
}

type GiveErrors = { amount?: string; name?: string; email?: string };

export function GivingForm() {
  const [frequency, setFrequency] = useState<"once" | "monthly">("once");
  const [preset, setPreset] = useState<number | null>(1000);
  const [customAmount, setCustomAmount] = useState("");
  const [fund, setFund] = useState<FundId>("general");
  const [dedication, setDedication] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<GiveErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const amount = customAmount.trim() === "" ? preset : Number(customAmount);
  const validAmount = amount !== null && Number.isFinite(amount) && amount > 0;
  const fundLabel = givingContent.funds.find((item) => item.id === fund)?.label ?? "General fund";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors: GiveErrors = {};
    if (!validAmount) nextErrors.amount = "Please choose or enter an amount.";
    if (name.trim() === "") nextErrors.name = "Please tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter an email address we can send a receipt to.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="thank-you">
        <span aria-hidden="true" className="thank-you__mark">
          ✝
        </span>
        <h2>Thank you for a willing heart.</h2>
        <p>
          {`You would be giving ${formatAmount(amount ?? 0)}${frequency === "monthly" ? " each month" : ""} to the ${fundLabel.toLowerCase()}${dedication.trim() === "" ? "" : ` in memory or honour of ${dedication.trim()}`}.`}
        </p>
        <p className="trust-note">{givingContent.trustNote}</p>
        <Button
          className="site-button"
          onClick={() => {
            setSubmitted(false);
            setName("");
            setEmail("");
            setDedication("");
            setErrors({});
          }}
          type="button"
          variant="default"
        >
          Give again
        </Button>
      </div>
    );
  }

  return (
    <form className="offering-form" noValidate onSubmit={handleSubmit}>
      <fieldset className="form-group">
        <legend>How would you like to give?</legend>
        <div className="frequency-options">
          <label className="choice-label">
            <input
              checked={frequency === "once"}
              name="frequency"
              onChange={() => setFrequency("once")}
              type="radio"
              value="once"
            />
            One time
          </label>
          <label className="choice-label">
            <input
              checked={frequency === "monthly"}
              name="frequency"
              onChange={() => setFrequency("monthly")}
              type="radio"
              value="monthly"
            />
            Every month
          </label>
        </div>
      </fieldset>

      <fieldset className="form-group">
        <legend>Amount</legend>
        <div aria-label="Suggested amounts" className="amount-grid" role="group">
          {givingContent.amounts.map((value) => (
            <button
              aria-pressed={customAmount.trim() === "" && preset === value}
              className="amount-choice"
              key={value}
              onClick={() => {
                setPreset(value);
                setCustomAmount("");
              }}
              type="button"
            >
              {formatAmount(value)}
            </button>
          ))}
        </div>
        <input
          aria-label="Enter another amount"
          className="text-input"
          min={1}
          onChange={(event) => {
            setCustomAmount(event.target.value);
            setPreset(null);
          }}
          placeholder="Enter another amount"
          type="number"
          value={customAmount}
        />
        {errors.amount && <p className="form-error">{errors.amount}</p>}
      </fieldset>

      <div className="form-group">
        <label htmlFor="fund">Choose a fund</label>
        <select
          className="select-input"
          id="fund"
          onChange={(event) => setFund(event.target.value as FundId)}
          value={fund}
        >
          {givingContent.funds.map((item) => (
            <option key={item.id} value={item.id}>
              {item.label}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="dedication">{givingContent.dedicationLabel}</label>
        <input
          className="text-input"
          id="dedication"
          onChange={(event) => setDedication(event.target.value)}
          placeholder="Optional"
          type="text"
          value={dedication}
        />
        <p className="form-hint">Leave this empty if you would rather give quietly.</p>
      </div>

      <div className="form-group">
        <label htmlFor="give-name">{givingContent.nameLabel}</label>
        <input
          aria-invalid={errors.name ? true : undefined}
          className="text-input"
          id="give-name"
          onChange={(event) => setName(event.target.value)}
          type="text"
          value={name}
        />
        {errors.name && <p className="form-error">{errors.name}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="give-email">{givingContent.emailLabel}</label>
        <input
          aria-invalid={errors.email ? true : undefined}
          className="text-input"
          id="give-email"
          onChange={(event) => setEmail(event.target.value)}
          type="email"
          value={email}
        />
        {errors.email && <p className="form-error">{errors.email}</p>}
      </div>

      <p aria-live="polite" className="gift-summary">
        {validAmount
          ? `Giving ${formatAmount(amount ?? 0)}${frequency === "monthly" ? " each month" : ""} to ${fundLabel.toLowerCase()}`
          : "Choose an amount to see your gift summary."}
      </p>

      <Button className="site-button offering-submit" type="submit" variant="default">
        Complete your gift
      </Button>
    </form>
  );
}

function GivePage() {
  return (
    <ChurchLayout>
      <div className="give-page">
        <div className="page-wrap">
          <div className="page-intro">
            <p className="page-intro__eyebrow">{givingContent.eyebrow}</p>
            <h1>{givingContent.title}</h1>
            <p className="page-intro__copy">{givingContent.introduction}</p>
          </div>

          <div className="offering-card">
            <div className="offering-card__inner">
              <GivingForm />
            </div>
          </div>

          <p className="trust-note">{givingContent.trustNote}</p>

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

export const Route = createFileRoute("/give")({
  head: () => ({
    meta: [
      { title: "Give | Church of Innocent Sinners" },
      {
        name: "description",
        content:
          "Give once or monthly to the general fund, charity, mission, youth, or restoration work of the church.",
      },
      { property: "og:title", content: "Give | Church of Innocent Sinners" },
      {
        property: "og:description",
        content: "Give with a willing heart. Your gift helps us worship, care, and stay open.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GivePage,
});
