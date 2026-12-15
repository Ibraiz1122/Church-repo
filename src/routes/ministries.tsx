import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { ChurchLayout, ImagePlaceholder } from "@/components/church-site";
import { churchImages } from "@/data/church-images";
import { homeContent, ministries } from "@/data/site";

export const Route = createFileRoute("/ministries")({
  head: () => ({
    meta: [
      { title: "Ministries | Church of Innocent Sinners" },
      {
        name: "description",
        content:
          "Worship, charity, mission, restoration, and youth — the everyday ways this church cares for its neighbours.",
      },
      { property: "og:title", content: "Ministries | Church of Innocent Sinners" },
      {
        property: "og:description",
        content: "A little of what we do together, and a place for you in it.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MinistriesPage,
});

function MinistriesPage() {
  return (
    <ChurchLayout>
      <section className="page-section">
        <div className="page-wrap page-intro">
          <p className="page-intro__eyebrow">Ministries</p>
          <h1>{homeContent.ministriesTitle}</h1>
          <p className="page-intro__copy">{homeContent.ministriesIntro}</p>
        </div>
      </section>

      <section className="page-wrap ministries-list">
        {ministries.map((ministry) => (
          <article className="ministry-detail" id={ministry.id} key={ministry.id}>
            <div className="ministry-detail__image">
              <ImagePlaceholder
                alt={ministry.imageLabel.replace("Photo: ", "")}
                label={ministry.imageLabel}
                ratio="3:4"
                shape="arch"
                src={churchImages.ministries[ministry.id]}
              />
            </div>
            <div className="ministry-detail__copy">
              <h2>{ministry.title}</h2>
              <p>{ministry.description}</p>
              {ministry.id === "worship" ? (
                <Link className="text-link" to="/contact">
                  Plan your visit
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              ) : (
                <Link className="text-link" to="/contact">
                  Get involved
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              )}
            </div>
          </article>
        ))}
      </section>
    </ChurchLayout>
  );
}
