import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ChurchLayout, ImagePlaceholder } from "@/components/church-site";
import { churchImages } from "@/data/church-images";
import { aboutContent, leaders } from "@/data/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About | Church of Innocent Sinners" },
      {
        name: "description",
        content:
          "Who we are, what we try to hold close, and the people who help keep the door open.",
      },
      { property: "og:title", content: "About | Church of Innocent Sinners" },
      {
        property: "og:description",
        content: "A small, hopeful community where grace is not something you have to earn.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <ChurchLayout>
      <section className="page-section">
        <div className="page-wrap page-intro">
          <p className="page-intro__eyebrow">{aboutContent.eyebrow}</p>
          <h1>{aboutContent.title}</h1>
          <p className="page-intro__copy">{aboutContent.introduction}</p>
        </div>
      </section>

      <section className="page-section">
        <div className="page-wrap about-story">
          <div className="about-story__image">
            <ImagePlaceholder
              alt="The church doors standing open"
              label="Photo: the church doors standing open"
              ratio="3:4"
              shape="arch"
              src={churchImages.aboutDoors}
            />
          </div>
          <div className="about-story__copy">
            <h2>{aboutContent.storyTitle}</h2>
            {aboutContent.storyParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section beliefs-section">
        <div className="page-wrap">
          <div className="section-heading section-heading--centered">
            <p className="eyebrow">What we believe</p>
            <h2>{aboutContent.beliefsTitle}</h2>
          </div>

          <div className="beliefs-list">
            {aboutContent.beliefs.map((belief) => (
              <details key={belief.title}>
                <summary>{belief.title}</summary>
                <p>{belief.body}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="page-wrap">
          <div className="section-heading section-heading--centered">
            <p className="eyebrow">Our leaders</p>
            <h2>{aboutContent.leadersTitle}</h2>
            <p>{aboutContent.leadersIntro}</p>
          </div>

          <div className="leader-grid">
            {leaders.map((leader) => (
              <article className="leader-card" key={leader.name}>
                <ImagePlaceholder
                  alt={`Portrait of ${leader.name}, ${leader.role}`}
                  className="leader-card__image"
                  label={leader.imageLabel}
                  ratio="1:1"
                  shape="arch"
                  src={churchImages.leaders[leader.id]}
                />
                <h3>{leader.name}</h3>
                <p>{leader.role}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-closing">
        <p>{aboutContent.closing}</p>
        <Button asChild className="site-button" variant="default">
          <Link to="/contact">
            Say hello
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </Button>
      </section>
    </ChurchLayout>
  );
}
