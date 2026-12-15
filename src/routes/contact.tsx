import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ChurchLayout } from "@/components/church-site";
import { contactContent, serviceTimes } from "@/data/site";

type ContactErrors = { name?: string; email?: string; message?: string };

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState(contactContent.subjects[0] ?? "");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors: ContactErrors = {};
    if (name.trim() === "") nextErrors.name = "Please tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter an email address we can reply to.";
    }
    if (message.trim() === "") nextErrors.message = "Please write a short message.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSent(true);
  }

  if (sent) {
    return (
      <div className="thank-you">
        <span aria-hidden="true" className="thank-you__mark">
          ✝
        </span>
        <h2>Your message has been sent.</h2>
        <p>
          Thank you, {name.trim()}. Someone from the church will get back to you within two working
          days.
        </p>
        <Button
          className="site-button"
          onClick={() => {
            setSent(false);
            setName("");
            setEmail("");
            setMessage("");
            setErrors({});
          }}
          type="button"
          variant="default"
        >
          Write another message
        </Button>
      </div>
    );
  }

  return (
    <form className="contact-form" noValidate onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="contact-name">{contactContent.nameLabel}</label>
        <input
          aria-invalid={errors.name ? true : undefined}
          className="text-input"
          id="contact-name"
          onChange={(event) => setName(event.target.value)}
          type="text"
          value={name}
        />
        {errors.name && <p className="form-error">{errors.name}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="contact-email">{contactContent.emailLabel}</label>
        <input
          aria-invalid={errors.email ? true : undefined}
          className="text-input"
          id="contact-email"
          onChange={(event) => setEmail(event.target.value)}
          type="email"
          value={email}
        />
        {errors.email && <p className="form-error">{errors.email}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="contact-subject">{contactContent.subjectLabel}</label>
        <select
          className="select-input"
          id="contact-subject"
          onChange={(event) => setSubject(event.target.value)}
          value={subject}
        >
          {contactContent.subjects.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="contact-message">{contactContent.messageLabel}</label>
        <textarea
          aria-invalid={errors.message ? true : undefined}
          className="textarea-input"
          id="contact-message"
          onChange={(event) => setMessage(event.target.value)}
          value={message}
        />
        {errors.message && <p className="form-error">{errors.message}</p>}
      </div>

      <Button className="site-button" type="submit" variant="default">
        Send message
      </Button>
    </form>
  );
}

function ContactPage() {
  const phoneHref = `tel:${contactContent.phone.replace(/[^+\d]/g, "")}`;

  return (
    <ChurchLayout>
      <section className="page-section contact-intro">
        <div className="page-wrap page-intro">
          <p className="page-intro__eyebrow">{contactContent.eyebrow}</p>
          <h1>{contactContent.title}</h1>
          <p className="page-intro__copy">{contactContent.introduction}</p>
        </div>
      </section>

      <section className="page-section contact-section">
        <div className="page-wrap contact-layout">
          <div className="contact-form-area">
            <h2>{contactContent.formTitle}</h2>
            <ContactForm />
          </div>

          <aside className="contact-details">
            <h2>Where to find us</h2>
            <dl>
              <div>
                <MapPin aria-hidden="true" />
                <dt>{contactContent.addressLabel}</dt>
                <dd>{contactContent.address}</dd>
              </div>
              <div>
                <Phone aria-hidden="true" />
                <dt>{contactContent.phoneLabel}</dt>
                <dd>
                  <a href={phoneHref}>{contactContent.phone}</a>
                </dd>
              </div>
              <div>
                <Mail aria-hidden="true" />
                <dt>{contactContent.emailLabelContact}</dt>
                <dd>
                  <a href={`mailto:${contactContent.email}`}>{contactContent.email}</a>
                </dd>
              </div>
              <div>
                <Clock aria-hidden="true" />
                <dt>{contactContent.officeHoursLabel}</dt>
                <dd>{contactContent.officeHours}</dd>
              </div>
            </dl>

            <div className="contact-gatherings">
              <h3>Gather with us</h3>
              <ul>
                {serviceTimes.map((service) => (
                  <li key={service.day}>
                    <span className="contact-gatherings__day">{service.day}</span>
                    <span className="contact-gatherings__what">{service.gathering}</span>
                    <span className="contact-gatherings__time">{service.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </ChurchLayout>
  );
}

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Church of Innocent Sinners" },
      {
        name: "description",
        content:
          "Ask a question, plan a visit, or say hello. Find our address, phone, email, and office hours.",
      },
      { property: "og:title", content: "Contact | Church of Innocent Sinners" },
      {
        property: "og:description",
        content: "There is always time to talk. We will meet you with care.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});
