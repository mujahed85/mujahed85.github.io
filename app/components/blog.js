"use client";

import Link from "next/link";

const blogPosts = [
  {
    image: "assets/img/insights/ai.jpg",
    category: "Artificial Intelligence & GenAI",
    title: "Artificial Intelligence",
    tools: [
      "https://cdn.simpleicons.org/python/3776AB",
      "https://cdn.simpleicons.org/anthropic/D97757",
      "https://cdn.simpleicons.org/langchain/1C3C3C",
    ],
    description:
      "Cutting-edge research, tutorials, and enterprise insights on machine learning, deep learning, NLP, and Generative AI.",
    link: "/insights/ai",
  },
  {
    image: "assets/img/insights/bigdata.png",
    category: "Data Engineering & Databricks",
    title: "Big Data Insights",
    tools: [
      "https://cdn.simpleicons.org/databricks/FF3621",
      "https://cdn.simpleicons.org/apachespark/E25A1C",
      "https://cdn.simpleicons.org/apachekafka/231F20",
    ],
    description:
      "Renowned big data architecture articles covering data lakes, Spark, Databricks, and scalable analytics.",
    link: "/insights/bigdata",
  },
  {
    image: "assets/img/insights/cloud.jpg",
    category: "Cloud Architecture",
    title: "Cloud Insights",
    tools: [
      "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg",
      "https://cdn.simpleicons.org/googlecloud/4285F4",
    ],
    description:
      "Explore multi-cloud engineering across AWS, Azure, and GCP—from serverless compute to enterprise data services.",
    link: "/insights/cloud",
  },
  {
    image: "assets/img/insights/devops.png",
    category: "DevOps & Platform Engineering",
    title: "DevOps Insights",
    tools: [
      "https://cdn.simpleicons.org/docker/2496ED",
      "https://cdn.simpleicons.org/kubernetes/326CE5",
      "https://cdn.simpleicons.org/terraform/844FBA",
    ],
    description:
      "Practical guides on CI/CD, Kubernetes, Infrastructure as Code, and modern platform engineering.",
    link: "/insights/devops",
  },
];

export default function Blog() {
  return (
    <section id="insights" className="dark-section">
      <div className="container" data-aos="fade-up">
        <div className="text-center mx-auto mb-5" style={{ maxWidth: 760 }}>
          <div className="eyebrow-pill mb-3">Insights &amp; Knowledge Hub</div>
          <h2 className="fw-bold mb-3" style={{ fontSize: "clamp(1.85rem, 3vw, 2.5rem)" }}>
            Technical Insights &amp; Architecture Articles
          </h2>
          <p style={{ color: "var(--text-secondary)" }}>
            Curated articles covering AI, Generative AI, Big Data, Multi-Cloud
            Architecture, and DevOps engineering.
          </p>
        </div>

        <div className="row g-4">
          {blogPosts.map((post, idx) => (
            <div key={idx} className="col-lg-3 col-md-6">
              <div className="dark-card overflow-hidden h-100 d-flex flex-column">
                {/* Editorial Cover Image + Tool Badges */}
                <div style={{ height: 165, overflow: "hidden", position: "relative" }}>
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-100 h-100"
                    style={{ objectFit: "cover", transition: "transform 0.35s ease" }}
                    loading="lazy"
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "linear-gradient(180deg, rgba(8,11,20,0.1) 0%, rgba(8,11,20,0.7) 100%)",
                    }}
                  />
                  <div
                    className="position-absolute d-flex gap-2"
                    style={{ bottom: 10, left: 12, zIndex: 2 }}
                  >
                    {post.tools.map((logo, i) => (
                      <span
                        key={i}
                        className="d-inline-flex align-items-center justify-content-center rounded-2 bg-white shadow-sm"
                        style={{ width: 28, height: 28, padding: 4 }}
                      >
                        <img src={logo} alt="" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-4 d-flex flex-column flex-grow-1">
                  <span
                    className="mb-2 fw-semibold"
                    style={{ fontSize: "0.74rem", color: "#36D6E8", textTransform: "uppercase" }}
                  >
                    {post.category}
                  </span>
                  <h4 className="fs-5 fw-bold mb-2">{post.title}</h4>
                  <p style={{ color: "var(--text-secondary)", fontSize: "0.88rem" }} className="mb-4">
                    {post.description}
                  </p>
                  <Link
                    href={post.link}
                    className="mt-auto fw-semibold text-decoration-none"
                    style={{ color: "#4385FF", fontSize: "0.9rem" }}
                  >
                    Read Articles <i className="bi bi-arrow-right ms-1" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
