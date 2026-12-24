"use client";

import { useState } from "react";

const programs = [
  {
    title: "Generative AI & Applied AI",
    level: "Enterprise / Advanced",
    desc: "Architecting LLM applications, RAG pipelines, and Agentic AI workflows for enterprise automation.",
    areas: ["LLMs & Prompt Engineering", "RAG & Vector Databases", "Agentic AI"],
    audience: "AI Engineers, Architects & Tech Leads",
  },
  {
    title: "Data Engineering & Databricks",
    level: "Advanced",
    desc: "Building unified Lakehouse architectures with Delta Lake, PySpark, and medallion pipelines.",
    areas: ["Databricks Lakehouse", "Delta Lake & Spark", "Unity Catalog"],
    audience: "Data Engineers & Platform Teams",
  },
  {
    title: "Azure Cloud Architecture",
    level: "Enterprise",
    desc: "Designing resilient, secure, and cost-optimized cloud solutions on Microsoft Azure.",
    areas: ["Azure Synapse & ADF", "AKS & Networking", "Cloud Security"],
    audience: "Cloud Architects & Senior Engineers",
  },
  {
    title: "AWS Cloud Architecture",
    level: "Enterprise",
    desc: "End-to-end AWS solution design covering compute, serverless, data lakes, and governance.",
    areas: ["AWS Lambda & ECS", "S3, Glue & Redshift", "IAM & Well-Architected"],
    audience: "Cloud & Solutions Architects",
  },
  {
    title: "Google Cloud Platform",
    level: "Intermediate / Advanced",
    desc: "Modern data analytics and cloud-native application architecture on GCP.",
    areas: ["BigQuery & Dataflow", "GKE & Cloud Run", "Vertex AI"],
    audience: "Data & Cloud Engineering Teams",
  },
  {
    title: "Apache Spark & Big Data",
    level: "Advanced",
    desc: "Distributed data processing, performance tuning, and streaming analytics at scale.",
    areas: ["PySpark Optimization", "Structured Streaming", "Partitioning & Tuning"],
    audience: "Big Data & ETL Developers",
  },
  {
    title: "DevOps & Kubernetes",
    level: "Intermediate / Advanced",
    desc: "Containerization, orchestration, IaC with Terraform, and automated CI/CD pipelines.",
    areas: ["Docker & Kubernetes", "Terraform & Ansible", "GitHub Actions / Jenkins"],
    audience: "DevOps & Platform Engineers",
  },
  {
    title: "MLOps & AIOps",
    level: "Enterprise",
    desc: "Operationalizing ML models with MLflow, automated retraining, and intelligent observability.",
    areas: ["Model Registry & CI/CD", "Drift Monitoring", "AIOps Automation"],
    audience: "ML Engineers & SREs",
  },
  {
    title: "Enterprise Data Architecture",
    level: "Enterprise",
    desc: "Strategic data modeling, governance, and modernization across hybrid and multi-cloud estates.",
    areas: ["Data Mesh & Lakehouse", "Snowflake & RDBMS", "Data Governance"],
    audience: "Principal Architects & CTOs",
  },
];

const deliveryModels = [
  {
    title: "Onsite Corporate Training",
    img: "assets/img/onsite.png",
    desc: "High-impact, in-person workshops tailored to your engineering teams and enterprise stack.",
  },
  {
    title: "Virtual Instructor-Led Training (VILT)",
    img: "assets/img/online.png",
    desc: "Interactive live online cohorts with hands-on labs, architecture reviews, and Q&A.",
  },
  {
    title: "Customized Recorded Learning",
    img: "assets/img/recording-camera-icon-or-video-vector-45246520.jpg",
    desc: "On-demand, organization-specific video modules for scalable global onboarding.",
  },
  {
    title: "Enterprise Technology Consulting",
    img: "assets/img/consultin.png",
    desc: "Architecture advisory, AI/Data roadmap design, and cloud modernization consulting.",
  },
];

export default function Services() {
  const [selectedProgram, setSelectedProgram] = useState(null);
  const [domain, setDomain] = useState("Generative AI & Applied AI");
  const [complexity, setComplexity] = useState("Enterprise");
  const [audience, setAudience] = useState("Engineering Teams");
  const [delivery, setDelivery] = useState("Virtual Instructor-Led Training (VILT)");

  return (
    <section id="training" className="dark-section-alt">
      <div className="container" data-aos="fade-up">
        {/* Signature Training Header */}
        <div className="text-center mx-auto mb-5" style={{ maxWidth: 780 }}>
          <div className="eyebrow-pill mb-3">Corporate Training</div>
          <h2 className="fw-bold mb-3" style={{ fontSize: "clamp(1.85rem, 3vw, 2.5rem)" }}>
            Enterprise Technology Training That Goes Beyond Theory.
          </h2>
          <p style={{ color: "#A7B1C5", fontSize: "1.02rem" }}>
            Practical, architecture-driven technical learning designed for
            experienced professionals and enterprise engineering teams.
          </p>
        </div>

        {/* 9 Program Cards */}
        <div className="row g-4 mb-5">
          {programs.map((prog, idx) => (
            <div key={idx} className="col-lg-4 col-md-6">
              <div className="dark-card p-4 h-100 d-flex flex-column">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <span
                    className="px-2 py-1 rounded-2 fw-semibold"
                    style={{
                      fontSize: "0.72rem",
                      background: "rgba(67, 133, 255, 0.14)",
                      color: "#36D6E8",
                    }}
                  >
                    {prog.level}
                  </span>
                  <i className="bi bi-layers" style={{ color: "#8865FF" }} />
                </div>

                <h4 className="fs-5 fw-bold mb-2">{prog.title}</h4>
                <p style={{ color: "#A7B1C5", fontSize: "0.9rem" }} className="mb-3">
                  {prog.desc}
                </p>

                <ul className="list-unstyled mb-3" style={{ fontSize: "0.84rem", color: "#F5F7FC" }}>
                  {prog.areas.map((area) => (
                    <li key={area} className="mb-1">
                      <i className="bi bi-check2-circle me-2" style={{ color: "#36D6E8" }} />
                      {area}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-3" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
                  <div className="mb-2" style={{ fontSize: "0.78rem", color: "#A7B1C5" }}>
                    <strong>Audience:</strong> {prog.audience}
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedProgram(selectedProgram === prog.title ? null : prog.title)
                    }
                    className="btn btn-sm p-0 fw-semibold"
                    style={{ color: "#4385FF", background: "none", border: "none" }}
                  >
                    {selectedProgram === prog.title ? "Hide Details" : "Explore Program"}{" "}
                    <i className="bi bi-arrow-right-short" />
                  </button>
                  {selectedProgram === prog.title && (
                    <div
                      className="mt-2 p-2 rounded-2"
                      style={{
                        background: "rgba(67,133,255,0.08)",
                        fontSize: "0.8rem",
                        color: "#A7B1C5",
                      }}
                    >
                      Includes hands-on labs, real-world architecture case studies,
                      and customizable syllabus.{" "}
                      <a href="#contact" style={{ color: "#36D6E8" }}>
                        Request syllabus →
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Training Delivery Models */}
        <div id="services" className="pt-4">
          <div className="text-center mb-4">
            <h3 className="fw-bold">Training Delivery Models</h3>
            <p style={{ color: "#A7B1C5" }}>
              Flexible formats engineered for global enterprise teams.
            </p>
          </div>
          <div className="row g-4">
            {deliveryModels.map((model, idx) => (
              <div key={idx} className="col-lg-3 col-md-6">
                <div className="dark-card p-4 h-100 text-center d-flex flex-column align-items-center">
                  <div
                    className="mb-3 p-2 rounded-3 bg-white d-inline-flex align-items-center justify-content-center"
                    style={{ width: 68, height: 68 }}
                  >
                    <img
                      src={model.img}
                      alt={model.title}
                      style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }}
                    />
                  </div>
                  <h5 className="fs-6 fw-bold mb-2">{model.title}</h5>
                  <p className="mb-0" style={{ fontSize: "0.86rem", color: "#A7B1C5" }}>
                    {model.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-5">
            <a href="#contact" className="btn-accent-gradient">
              Build a Customized Training Program for Your Team{" "}
              <i className="bi bi-arrow-right" />
            </a>
          </div>
        </div>

        {/* Training Approach: From concepts to implementation */}
        <div className="pt-5 mt-4">
          <div className="mb-4">
            <div
              className="d-flex align-items-center gap-2 mb-2 fw-semibold text-uppercase"
              style={{ fontSize: "0.76rem", letterSpacing: "0.08em", color: "#4385FF" }}
            >
              <span style={{ width: 24, height: 2, background: "#4385FF", display: "inline-block" }} />
              Training Approach
            </div>
            <h3 className="fw-bold mb-2" style={{ fontSize: "clamp(1.65rem, 2.8vw, 2.25rem)" }}>
              From concepts to implementation.
            </h3>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.98rem" }}>
              Architecture-driven learning combines the why, the how and the hands-on practice.
            </p>
          </div>

          <div className="row g-4">
            {[
              {
                step: "01 — Assess",
                title: "Understand requirements",
                desc: "Identify the team's current skills, targets and practical use cases.",
              },
              {
                step: "02 — Design",
                title: "Plan the learning path",
                desc: "Align modules and lab exercises to the required competencies.",
              },
              {
                step: "03 — Deliver",
                title: "Learn by building",
                desc: "Combine architecture walkthroughs, demonstrations and guided labs.",
              },
              {
                step: "04 — Apply",
                title: "Validate the learning",
                desc: "Use practical exercises and feedback to assess understanding.",
              },
            ].map((item, idx) => (
              <div key={item.step} className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay={idx * 80}>
                <div
                  className="dark-card p-4 h-100 tech-pill-motion"
                  style={{ borderTop: "3px solid #2563EB" }}
                >
                  <div className="fw-semibold mb-2" style={{ fontSize: "0.8rem", color: "#2563EB" }}>
                    {item.step}
                  </div>
                  <h5 className="fw-bold mb-2">{item.title}</h5>
                  <p className="mb-0" style={{ fontSize: "0.88rem", color: "var(--text-secondary)" }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Enterprise Training Discovery */}
        <div className="dark-card p-4 p-md-5 mt-5">
          <div className="row g-4 align-items-center">
            <div className="col-lg-5">
              <div className="eyebrow-pill mb-2">Training Discovery</div>
              <h3 className="fw-bold mb-2">Configure Your Enterprise Program</h3>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.92rem" }}>
                Select your domain, complexity, audience, and delivery model to
                generate a structured enquiry summary.
              </p>
            </div>
            <div className="col-lg-7">
              <div className="row g-3 mb-3">
                <div className="col-md-6">
                  <label className="form-label small fw-semibold">Technology Domain</label>
                  <select
                    className="form-select bg-dark text-white border-secondary"
                    value={domain}
                    onChange={(e) => setDomain(e.target.value)}
                  >
                    {programs.map((p) => (
                      <option key={p.title} value={p.title}>{p.title}</option>
                    ))}
                  </select>
                </div>
                <div className="col-md-6">
                  <label className="form-label small fw-semibold">Training Complexity</label>
                  <select
                    className="form-select bg-dark text-white border-secondary"
                    value={complexity}
                    onChange={(e) => setComplexity(e.target.value)}
                  >
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                    <option value="Enterprise">Enterprise</option>
                  </select>
                </div>
                <div className="col-md-6">
                  <label className="form-label small fw-semibold">Audience Type</label>
                  <select
                    className="form-select bg-dark text-white border-secondary"
                    value={audience}
                    onChange={(e) => setAudience(e.target.value)}
                  >
                    <option value="Engineering Teams">Engineering Teams</option>
                    <option value="Architects & Tech Leads">Architects &amp; Tech Leads</option>
                    <option value="L&D / Cross-Functional">L&amp;D / Cross-Functional</option>
                  </select>
                </div>
                <div className="col-md-6">
                  <label className="form-label small fw-semibold">Delivery Model</label>
                  <select
                    className="form-select bg-dark text-white border-secondary"
                    value={delivery}
                    onChange={(e) => setDelivery(e.target.value)}
                  >
                    {deliveryModels.map((m) => (
                      <option key={m.title} value={m.title}>{m.title}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div
                className="p-3 rounded-3 d-flex flex-wrap align-items-center justify-content-between gap-3"
                style={{ background: "rgba(67,133,255,0.1)", border: "1px solid rgba(67,133,255,0.3)" }}
              >
                <div style={{ fontSize: "0.86rem" }}>
                  <strong>Summary:</strong> {domain} • {complexity} • {audience} • {delivery}
                </div>
                <a
                  href="#contact"
                  onClick={() => {
                    window.dispatchEvent(
                      new CustomEvent("trainingEnquiry", {
                        detail: { domain, complexity, audience, delivery },
                      })
                    );
                  }}
                  className="btn-accent-gradient py-2 px-3"
                  style={{ fontSize: "0.84rem" }}
                >
                  Proceed to Enquiry <i className="bi bi-arrow-right" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
