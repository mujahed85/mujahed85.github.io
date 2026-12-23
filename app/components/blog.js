"use client";

import Link from "next/link";

const blogPosts = [
  {
    icon: "bi-stars",
    gradient: "linear-gradient(135deg, #2563EB 0%, #8865FF 100%)",
    category: "Artificial Intelligence & GenAI",
    title: "Artificial Intelligence",
    description:
      "Cutting-edge research, tutorials, and enterprise insights on machine learning, deep learning, NLP, and Generative AI.",
    link: "/insights/ai",
  },
  {
    icon: "bi-database-gear",
    gradient: "linear-gradient(135deg, #0891B2 0%, #36D6E8 100%)",
    category: "Data Engineering & Databricks",
    title: "Big Data Insights",
    description:
      "Renowned big data architecture articles covering data lakes, Spark, Databricks, and scalable analytics.",
    link: "/insights/bigdata",
  },
  {
    icon: "bi-clouds",
    gradient: "linear-gradient(135deg, #4385FF 0%, #1D4ED8 100%)",
    category: "Cloud Architecture",
    title: "Cloud Insights",
    description:
      "Explore multi-cloud engineering across AWS, Azure, and GCP—from serverless compute to enterprise data services.",
    link: "/insights/cloud",
  },
  {
    icon: "bi-infinity",
    gradient: "linear-gradient(135deg, #7C3AED 0%, #EC4899 100%)",
    category: "DevOps & Platform Engineering",
    title: "DevOps Insights",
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
                {/* Trendy Gradient & Architectural Icon Banner */}
                <div
                  className="d-flex align-items-center justify-content-center position-relative"
                  style={{
                    height: 150,
                    background: post.gradient,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.22), transparent 60%)",
                    }}
                  />
                  <i
                    className={`bi ${post.icon}`}
                    style={{ fontSize: "3.25rem", color: "#ffffff", position: "relative", zIndex: 1 }}
                  />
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
