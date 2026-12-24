"use client";

import { useState } from "react";

const universeDomains = [
  {
    id: "ai",
    title: "Artificial Intelligence",
    short: "AI",
    icon: "bi-cpu",
    color: "#4385FF",
    trending: ["Agentic Workflows", "Explainable AI", "Edge Inference"],
    specializations: ["Supervised & Unsupervised ML", "Deep Learning (CNN, RNN, PyTorch)", "NLP & Computer Vision"],
    training: ["Generative AI & Applied AI", "MLOps & AIOps"],
    architecture: ["Model Serving Pipelines", "Feature Stores", "AI Governance & Guardrails"],
    technologies: [
      { name: "Python", logo: "https://cdn.simpleicons.org/python/3776AB" },
      { name: "PyTorch", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pytorch/pytorch-original.svg" },
      { name: "TensorFlow", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tensorflow/tensorflow-original.svg" },
      { name: "Scikit-learn", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/scikitlearn/scikitlearn-original.svg" },
      { name: "OpenCV", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/opencv/opencv-original.svg" },
    ],
  },
  {
    id: "genai",
    title: "Generative AI",
    short: "GenAI",
    icon: "bi-stars",
    color: "#8865FF",
    trending: ["Agentic AI", "RAG Pipelines", "MCP & Tool Use", "Prompt Engineering"],
    specializations: ["LLM Fine-Tuning & Evaluation", "Multi-Agent Orchestration", "Vector Search & Embeddings"],
    training: ["Generative AI & Applied AI"],
    architecture: ["Enterprise RAG Blueprint", "Semantic Caching", "LLM Gateway & Guardrails"],
    technologies: [
      { name: "LangChain", logo: "https://cdn.simpleicons.org/langchain/1C3C3C" },
      { name: "Claude / LLMs", logo: "https://cdn.simpleicons.org/anthropic/D97757" },
      { name: "MCP", logo: "https://cdn.simpleicons.org/modelcontextprotocol/000000" },
      { name: "n8n", logo: "https://cdn.simpleicons.org/n8n/EA4B71" },
      { name: "Python", logo: "https://cdn.simpleicons.org/python/3776AB" },
    ],
  },
  {
    id: "data-eng",
    title: "Data Engineering",
    short: "Data Eng",
    icon: "bi-database-gear",
    color: "#36D6E8",
    trending: ["Lakehouse Architecture", "dbt Modeling", "Unity Catalog"],
    specializations: ["Medallion Architecture (Bronze/Silver/Gold)", "Batch & Streaming ETL/ELT", "Data Quality & Lineage"],
    training: ["Data Engineering & Databricks", "Enterprise Data Architecture"],
    architecture: ["Delta Lakehouse", "Change Data Capture (CDC)", "Schema Evolution"],
    technologies: [
      { name: "Databricks", logo: "https://cdn.simpleicons.org/databricks/FF3621" },
      { name: "dbt", logo: "https://cdn.simpleicons.org/dbt/FF694B" },
      { name: "Apache Airflow", logo: "https://cdn.simpleicons.org/apacheairflow/017CEE" },
      { name: "Snowflake", logo: "https://cdn.simpleicons.org/snowflake/29B5E8" },
      { name: "PostgreSQL", logo: "https://cdn.simpleicons.org/postgresql/4169E1" },
    ],
  },
  {
    id: "big-data",
    title: "Big Data",
    short: "Big Data",
    icon: "bi-hdd-stack",
    color: "#F59E0B",
    trending: ["Real-Time Streaming", "Spark Optimization", "Serverless Compute"],
    specializations: ["Distributed Processing at Scale", "Structured Streaming", "Partitioning & Query Tuning"],
    training: ["Apache Spark & Big Data", "Data Engineering & Databricks"],
    architecture: ["Lambda & Kappa Architectures", "Event-Driven Ingestion", "Columnar Storage (Parquet/Delta)"],
    technologies: [
      { name: "Apache Spark", logo: "https://cdn.simpleicons.org/apachespark/E25A1C" },
      { name: "Apache Kafka", logo: "https://cdn.simpleicons.org/apachekafka/231F20" },
      { name: "Hadoop", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/hadoop/hadoop-original.svg" },
      { name: "Databricks", logo: "https://cdn.simpleicons.org/databricks/FF3621" },
    ],
  },
  {
    id: "cloud",
    title: "Multi-Cloud Architecture",
    short: "Multi-Cloud",
    icon: "bi-clouds",
    color: "#4385FF",
    trending: ["Multi-Cloud FinOps", "Zero-Trust Security", "Serverless AI"],
    specializations: ["AWS, Azure & GCP Solution Design", "Cloud Migration & Modernization", "Identity & Network Governance"],
    training: ["Azure Cloud Architecture", "AWS Cloud Architecture", "Google Cloud Platform"],
    architecture: ["Landing Zones", "Hub-and-Spoke Networking", "High-Availability & DR"],
    technologies: [
      { name: "AWS", logo: "https://cdn.simpleicons.org/amazonaws/FF9900" },
      { name: "Azure", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg" },
      { name: "Google Cloud", logo: "https://cdn.simpleicons.org/googlecloud/4285F4" },
      { name: "Oracle Cloud", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/oracle/oracle-original.svg" },
    ],
  },
  {
    id: "devops",
    title: "DevOps",
    short: "DevOps",
    icon: "bi-infinity",
    color: "#10B981",
    trending: ["Platform Engineering", "GitOps", "OpenTelemetry"],
    specializations: ["Containerization & Orchestration", "Infrastructure as Code (IaC)", "Automated CI/CD Delivery"],
    training: ["DevOps & Kubernetes"],
    architecture: ["Immutable Infrastructure", "Blue/Green & Canary Deployments", "Observability Stack"],
    technologies: [
      { name: "Docker", logo: "https://cdn.simpleicons.org/docker/2496ED" },
      { name: "Kubernetes", logo: "https://cdn.simpleicons.org/kubernetes/326CE5" },
      { name: "Terraform", logo: "https://cdn.simpleicons.org/terraform/844FBA" },
      { name: "GitHub", logo: "https://cdn.simpleicons.org/github/181717" },
      { name: "Jenkins", logo: "https://cdn.simpleicons.org/jenkins/D24939" },
    ],
  },
  {
    id: "mlops",
    title: "MLOps",
    short: "MLOps",
    icon: "bi-gear-wide-connected",
    color: "#8865FF",
    trending: ["LLMOps", "Automated Retraining", "Drift Monitoring"],
    specializations: ["Model Registry & Versioning", "CI/CD for ML Pipelines", "AIOps & Incident Automation"],
    training: ["MLOps & AIOps", "Generative AI & Applied AI"],
    architecture: ["End-to-End ML Lifecycle", "Shadow & Canary Model Rollouts", "Telemetry & Feedback Loops"],
    technologies: [
      { name: "MLflow", logo: "https://cdn.simpleicons.org/mlflow/0194E2" },
      { name: "Docker", logo: "https://cdn.simpleicons.org/docker/2496ED" },
      { name: "Kubernetes", logo: "https://cdn.simpleicons.org/kubernetes/326CE5" },
      { name: "Git", logo: "https://cdn.simpleicons.org/git/F05032" },
    ],
  },
  {
    id: "enterprise",
    title: "Enterprise Architecture",
    short: "Enterprise",
    icon: "bi-diagram-3",
    color: "#36D6E8",
    trending: ["Data Mesh", "Composable Enterprise", "AI-First Modernization"],
    specializations: ["Strategic Technology Roadmaps", "Data Governance & Compliance", "Cross-Platform Integration"],
    training: ["Enterprise Data Architecture", "Corporate Lateral Technology Training"],
    architecture: ["Domain-Driven Design", "Event-Driven Microservices", "Unified Governance"],
    technologies: [
      { name: "Snowflake", logo: "https://cdn.simpleicons.org/snowflake/29B5E8" },
      { name: "PostgreSQL", logo: "https://cdn.simpleicons.org/postgresql/4169E1" },
      { name: "Azure", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg" },
      { name: "AWS", logo: "https://cdn.simpleicons.org/amazonaws/FF9900" },
    ],
  },
];

export default function Skills() {
  const [activeId, setActiveId] = useState("genai");
  const active = universeDomains.find((d) => d.id === activeId) || universeDomains[0];

  return (
    <section id="expertise" className="dark-section">
      <div className="container" data-aos="fade-up">
        <div className="text-center mx-auto mb-5" style={{ maxWidth: 780 }}>
          <div className="eyebrow-pill mb-3">Interactive Technology Universe</div>
          <h2 className="fw-bold mb-3" style={{ fontSize: "clamp(1.85rem, 3vw, 2.5rem)" }}>
            Expertise &amp; Technology Ecosystem
          </h2>
          <p style={{ color: "var(--text-secondary)", fontSize: "1.02rem" }}>
            Click any domain node in the universe below to explore its
            technologies, specializations, training programs, and architecture
            concepts.
          </p>
        </div>

        {/* Interactive Domain Selector Pills */}
        <div className="d-flex flex-wrap justify-content-center gap-2 mb-4" role="tablist" aria-label="Technology Domains">
          {universeDomains.map((dom) => {
            const isActive = dom.id === activeId;
            return (
              <button
                key={dom.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(dom.id)}
                className="btn d-inline-flex align-items-center gap-2 px-3 py-2 rounded-pill tech-pill-motion"
                style={{
                  background: isActive
                    ? "linear-gradient(135deg, #4385FF 0%, #8865FF 100%)"
                    : "var(--bg-surface)",
                  color: isActive ? "#ffffff" : "var(--text-secondary)",
                  border: isActive ? "1px solid transparent" : "1px solid var(--border-dark)",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                }}
              >
                <i className={`bi ${dom.icon}`} />
                {dom.title}
              </button>
            );
          })}
        </div>

        {/* Interactive Universe Detail Panel */}
        <div className="dark-card p-4 p-md-5">
          <div className="row g-4 align-items-start">
            {/* Left: Domain Identity & Trending */}
            <div className="col-lg-5">
              <div className="d-flex align-items-center gap-3 mb-3">
                <span
                  className="d-inline-flex align-items-center justify-content-center rounded-3"
                  style={{
                    width: 48,
                    height: 48,
                    background: "rgba(67, 133, 255, 0.14)",
                    color: active.color,
                    fontSize: "1.4rem",
                  }}
                >
                  <i className={`bi ${active.icon}`} />
                </span>
                <h3 className="fw-bold mb-0">{active.title}</h3>
              </div>

              <div className="mb-4">
                <div className="text-uppercase fw-semibold mb-2 d-flex align-items-center gap-2" style={{ fontSize: "0.74rem", letterSpacing: "0.08em", color: "#8865FF" }}>
                  <i className="bi bi-fire" /> Trending Topics
                </div>
                <div className="d-flex flex-wrap gap-2">
                  {active.trending.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-pill fw-semibold"
                      style={{
                        background: "rgba(136,101,255,0.14)",
                        border: "1px solid rgba(136,101,255,0.35)",
                        fontSize: "0.78rem",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-3">
                <div className="text-uppercase fw-semibold mb-2" style={{ fontSize: "0.74rem", letterSpacing: "0.08em", color: "#36D6E8" }}>
                  Relevant Training Programs
                </div>
                <div className="d-flex flex-wrap gap-2">
                  {active.training.map((prog) => (
                    <a
                      key={prog}
                      href="#training"
                      className="px-3 py-1 rounded-3 text-decoration-none fw-medium"
                      style={{
                        background: "rgba(67,133,255,0.12)",
                        border: "1px solid rgba(67,133,255,0.3)",
                        color: "#4385FF",
                        fontSize: "0.82rem",
                      }}
                    >
                      {prog} →
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Technologies, Specializations, Architecture Concepts */}
            <div className="col-lg-7">
              <div className="mb-4">
                <div className="text-uppercase fw-semibold mb-3" style={{ fontSize: "0.74rem", letterSpacing: "0.08em", color: "#36D6E8" }}>
                  Technologies
                </div>
                <div className="d-flex flex-wrap gap-2">
                  {active.technologies.map((tech) => (
                    <span
                      key={tech.name}
                      className="px-3 py-2 rounded-3 fw-medium d-inline-flex align-items-center gap-2 tech-pill-motion"
                      style={{
                        background: "rgba(255, 255, 255, 0.96)",
                        border: "1px solid var(--border-dark)",
                        color: "#0F172A",
                        fontSize: "0.86rem",
                      }}
                    >
                      <img src={tech.logo} alt={tech.name} style={{ width: 18, height: 18, objectFit: "contain" }} />
                      {tech.name}
                    </span>
                  ))}
                </div>
              </div>

              <div className="row g-3">
                <div className="col-md-6">
                  <div className="p-3 rounded-3 h-100" style={{ background: "rgba(128,128,128,0.06)", border: "1px solid var(--border-dark)" }}>
                    <div className="text-uppercase fw-semibold mb-2" style={{ fontSize: "0.72rem", letterSpacing: "0.08em", color: "#4385FF" }}>
                      Specialization Areas
                    </div>
                    <ul className="list-unstyled mb-0" style={{ fontSize: "0.85rem" }}>
                      {active.specializations.map((s) => (
                        <li key={s} className="mb-1">
                          <i className="bi bi-check2 me-2" style={{ color: "#36D6E8" }} />
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="p-3 rounded-3 h-100" style={{ background: "rgba(128,128,128,0.06)", border: "1px solid var(--border-dark)" }}>
                    <div className="text-uppercase fw-semibold mb-2" style={{ fontSize: "0.72rem", letterSpacing: "0.08em", color: "#8865FF" }}>
                      Related Architecture Concepts
                    </div>
                    <ul className="list-unstyled mb-0" style={{ fontSize: "0.85rem" }}>
                      {active.architecture.map((a) => (
                        <li key={a} className="mb-1">
                          <i className="bi bi-diagram-2 me-2" style={{ color: "#8865FF" }} />
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Complete Technical Skills Matrix (Original Vast Showcase in Modern Style) */}
        <div className="mt-5">
          <div className="text-center mb-4">
            <h3 className="fw-bold">Complete Technical Skills Matrix</h3>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.94rem" }}>
              Comprehensive breakdown across Programming, Databases, Multi-Cloud, Big Data, DevOps, and Security.
            </p>
          </div>
          <div className="row g-4">
            {[
              {
                title: "Programming & Scripting",
                icon: "bi-code-slash",
                color: "#4385FF",
                items: [
                  "Python (Basic to Advance: OOP, Design Patterns, Decorators, Metaclasses, Flask, FastAPI, Django, Gunicorn, Boto3, AWS CDK, NumPy, Pandas, TensorFlow, PyTorch, JAX, Hugging Face, DeepSpeed)",
                  "Scala (Basic to Advance: Pattern Matching, Traits, Concurrency, Akka/SBT, Implicits, Monads, Functors, Effect Systems)",
                  "Java (Core & Advance), MS.Net (VB.Net, C#.Net, ADO.Net, LINQ, MVC, MVVM), Node.js",
                  "Scripting & Data Formats: PowerShell, Linux Shell Scripting, JSON, YAML, XML, Big Data Scala & R",
                ],
              },
              {
                title: "Databases, Vector & Search Stores",
                icon: "bi-database",
                color: "#36D6E8",
                items: [
                  "SQL & PL/SQL (DML, DDL, Joins, Subqueries, Cursors, Procedures, Triggers, Indexes)",
                  "RDBMS & Data Warehouses: MySQL, SQL Server, PostgreSQL, Snowflake, Azure Synapse Analytics, GCP BigQuery, Azure OneLake Fabric, AWS Redshift",
                  "Key-Value & Time Series: Redis, Riak, Amazon DynamoDB, InfluxDB, TimescaleDB, Prometheus, OpenTSDB",
                  "Vector & Search Databases: Pinecone, Weaviate, FAISS, Milvus, Qdrant, Vespa, Elasticsearch, Apache Solr, Logstash, Kibana",
                  "Distributed Storage: Hadoop HDFS, Amazon S3, Google Cloud Storage",
                ],
              },
              {
                title: "Multi-Cloud (AWS, Azure, GCP & Twilio)",
                icon: "bi-clouds",
                color: "#8865FF",
                items: [
                  "AWS: EC2, Lambda, ECS, EKS, S3, EBS, EFS, CloudFormation, CloudWatch, VPC, API Gateway, IAM, Route53, RDS, DynamoDB, Glue, Redshift, SageMaker, Athena, EMR, Kinesis, QuickSight, CodePipeline",
                  "Microsoft Azure: VMs, Azure Functions, App Service, Blob Storage, Data Lake Gen2, Synapse Analytics, OneLake, Azure Data Fabric, HDInsight, Databricks, Azure DevOps, VNet, Entra ID / AD, SSO",
                  "GCP: Compute Engine, App Engine, GKE, Cloud Functions, Cloud Storage, Cloud SQL, Dataflow, BigQuery, Dataproc, Vertex AI, Vision/Speech/NLP APIs",
                  "Tele Cloud (Twilio): Serverless Functions, Autopilot, TaskRouter, Flex UI, Interactive IVR, Programmable SMS/Voice",
                ],
              },
              {
                title: "Big Data (Hadoop, Spark & Databricks)",
                icon: "bi-hdd-stack",
                color: "#F59E0B",
                items: [
                  "Hadoop: Apache Hadoop Ecosystem, MapReduce & HDFS Architecture, Ambari & Cloudera Administration",
                  "Apache Spark: Core, PySpark, Spark SQL, Scala Spark, DAG Scheduler, Catalyst & Cost-Based Optimizer, Broadcast & Accumulators",
                  "Databricks: E2 Runtime Architecture, Unity Catalog, Execution Plans, CI/CD on Databricks, Delta Lakehouse & Engine, MLflow Model Tracking & Drift Monitoring",
                ],
              },
              {
                title: "DevOps, Containers & Platform Engineering",
                icon: "bi-infinity",
                color: "#10B981",
                items: [
                  "Containers: Docker, Docker Compose, Docker Swarm, Kubernetes, AWS (ECS, ECR), Azure (AKS, ACR), GCP (GKE)",
                  "CI/CD & IaC: GitHub, Bitbucket, GitLab, Jenkins, Terraform, Ansible, Chef, Puppet, Octopus Deploy",
                  "Monitoring & Testing: Prometheus, Dynatrace, Splunk, Datadog, Selenium, CloudRepo",
                ],
              },
              {
                title: "Power Platform, Security & APIs",
                icon: "bi-shield-check",
                color: "#4385FF",
                items: [
                  "Microsoft Power Platform: Power BI, Power Apps, MS BI, Power Automate (AI Builder, Data Connectors, Dataverse)",
                  "System & Cloud Security: SSL/TLS, VPN, Firewall, Penetration Testing, AWS (KMS, IAM, GuardDuty, Inspector), Azure (VNet, NSG, Key Vault)",
                  "REST API & OS: Postman, JSON, XML, XSLT, XSD • UNIX, Linux (Ubuntu, Alpine, CentOS, RedHat), macOS, Windows",
                ],
              },
            ].map((group, gIdx) => (
              <div key={group.title} className="col-lg-6" data-aos="fade-up" data-aos-delay={gIdx * 60}>
                <div className="dark-card p-4 h-100 tech-pill-motion">
                  <h5 className="fw-bold mb-3 d-flex align-items-center gap-2">
                    <i className={`bi ${group.icon}`} style={{ color: group.color }} />
                    {group.title}
                  </h5>
                  <ul className="list-unstyled mb-0" style={{ fontSize: "0.86rem", color: "var(--text-secondary)" }}>
                    {group.items.map((item, idx) => {
                      const colonIdx = item.indexOf(":");
                      const hasLabel = colonIdx !== -1;
                      const label = hasLabel ? item.slice(0, colonIdx) : null;
                      const rest = hasLabel ? item.slice(colonIdx + 1) : item;
                      return (
                        <li key={idx} className="mb-2 d-flex align-items-start gap-2">
                          <i className="bi bi-chevron-right mt-1" style={{ color: group.color, flexShrink: 0, fontSize: "0.75rem" }} />
                          <span>
                            {label && (
                              <strong style={{ color: "var(--text-primary)", fontWeight: 700 }}>
                                {label}:
                              </strong>
                            )}
                            {rest}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
