import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Coffee, HeartHandshake, MapPin, Music } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ChurchLayout, ImagePlaceholder } from "@/components/church-site";
import { churchImages } from "@/data/church-images";
import {
  homeContent,
  ministries,
  serviceTimes,
  upcomingEvents,
} from "@/data/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Church of Innocent Sinners | There is room for you here" },
      {
        name: "description",
        content:
          "A small, hopeful church where you can come as you are to worship, share a meal, and find neighbours who care.",
      },
      { property: "og:title", content: "Church of Innocent Sinners" },
      {
        property: "og:description",
        content: "A place to come as you are, find grace, and make room for others.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const firstVisitSteps = [
  { icon: HeartHandshake, title: "A warm welcome", text: "Someone will meet you at the door, show you around and help you find a seat." },
  { icon: Music, title: "Honest worship", text: "About an hour of songs, prayer and a short, practical message from scripture." },
  { icon: Coffee, title: "Coffee after", text: "Stay for coffee and conversation. It is the easiest way to meet people." },
];

function HomePage() {
  return (
    <ChurchLayout>
      <section className="home-hero">
        <div className="home-hero__inner">
          <p className="home-hero__pill"><span aria-hidden="true">✦</span> {homeContent.eyebrow}</p>
          <h1>
            There is room <em>for you</em> here.
          </h1>
          <p className="home-hero__copy">{homeContent.introduction}</p>
          <div className="home-hero__actions">
            <Button asChild className="site-button" variant="default">
              <Link to="/contact">{homeContent.visitButton}</Link>
            </Button>
            <Button asChild className="site-button site-button--outline" variant="outline">
              <Link to="/give">Give with a willing heart</Link>
            </Button>
          </div>
          <dl className="home-hero__stats">
            <div><dt>Weekly gatherings</dt><dd>{serviceTimes.length}</dd></div>
            <div><dt>Ways to serve</dt><dd>{ministries.length}</dd></div>
            <div><dt>Everyone</dt><dd>Welcome</dd></div>
          </dl>
        </div>

        <div className="home-hero__frame">
          <ImagePlaceholder
            alt="Morning light through the windows of the church"
            label="Photo: morning light through the windows of the church"
            ratio="3:4"
            shape="arch"
            src={churchImages.homeHero}
            loading="eager"
          />
          <div className="home-hero__badge">
            <span className="home-hero__badge-label">Join us this {serviceTimes[0].day}</span>
            <span className="home-hero__badge-time">{serviceTimes[0].time}</span>
            <span className="home-hero__badge-place"><MapPin aria-hidden="true" /> Austin, Texas</span>
          </div>
        </div>
      </section>

      <section aria-label="Weekly gatherings" className="service-strip">
        <div className="service-strip__inner">
          {serviceTimes.map((service) => (
            <div className="service-item" key={service.day}>
              <span className="service-item__day">{service.day}</span>
              <span className="service-item__time">{service.time}</span>
              <span className="service-item__gathering">{service.gathering}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="page-section first-visit">
        <div className="page-wrap">
          <div className="section-heading section-heading--centered">
            <p className="eyebrow">Your first visit</p>
            <h2>What to expect on Sunday.</h2>
            <p>No dress code, no pressure. Here is how a morning with us usually goes.</p>
          </div>
          <ol className="first-visit__steps">
            {firstVisitSteps.map((step, index) => (
              <li key={step.title}>
                <span className="first-visit__number">0{index + 1}</span>
                <step.icon aria-hidden="true" className="first-visit__icon" />
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="page-section">
        <div className="page-wrap story-section">
          <div className="story-section__image">
            <ImagePlaceholder
              alt="Neighbours sharing a meal together"
              label="Photo: neighbours sharing a meal together"
              ratio="4:3"
              shape="arch"
              src={churchImages.homeStory}
            />
          </div>
          <div className="story-section__copy">
            <p className="eyebrow">A little about us</p>
            <h2>{homeContent.aboutTitle}</h2>
            <p>{homeContent.aboutCopy}</p>
            <Link className="text-link" to="/about">
              {homeContent.aboutLink}
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="page-section ministry-section">
        <div className="page-wrap">
          <div className="section-heading section-heading--centered">
            <p className="eyebrow">Ministries</p>
            <h2>{homeContent.ministriesTitle}</h2>
            <p>{homeContent.ministriesIntro}</p>
          </div>

          <div className="ministry-grid">
            {ministries.map((ministry) => (
              <article
                className={`ministry-card ministry-card--${ministry.tone}`}
                key={ministry.id}
              >
                <ImagePlaceholder
                  alt={ministry.homeImageLabel.replace("Photo: ", "")}
                  className="ministry-card__image"
                  label={ministry.homeImageLabel}
                  ratio="1:1"
                  shape="arch"
                  src={churchImages.ministries[ministry.id]}
                />
                <h3>{ministry.title}</h3>
                <p>{ministry.summary}</p>
                <Link to="/ministries">Read more</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section giving-band">
        <div className="page-wrap">
          <div className="section-heading section-heading--centered">
            <p className="eyebrow">Giving</p>
            <h2>{homeContent.givingTitle}</h2>
            <p>{homeContent.givingIntro}</p>
          </div>

          <div className="giving-use-grid">
            {homeContent.givingUses.map((use) => (
              <div className="giving-use" key={use.title}>
                <p className="giving-use__percent">{use.percent}</p>
                <h3>{use.title}</h3>
                <p>{use.description}</p>
              </div>
            ))}
          </div>

          <div className="home-hero__actions">
            <Button asChild className="site-button" variant="default">
              <Link to="/give">Give today</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="page-section events-section">
        <div className="page-wrap">
          <div className="section-heading section-heading--centered">
            <p className="eyebrow">What is coming up</p>
            <h2>{homeContent.eventsTitle}</h2>
          </div>

          <div className="event-list">
            {upcomingEvents.map((event) => (
              <article className="event-row" key={event.title}>
                <span className="event-row__date">{event.date}</span>
                <div>
                  <h3>{event.title}</h3>
                  <p>{event.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="scripture-section">
        <blockquote>{homeContent.quote}</blockquote>
        <cite>{homeContent.quoteCitation}</cite>
      </section>
    </ChurchLayout>
  );
}
