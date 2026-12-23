import fs from "fs";
import path from "path";
import InsightsCategoryView from "../../components/InsightsCategoryView";

const blogsData = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), "posts/data/blogs.json"), "utf8")
);

export default function DevopsInsightsPage() {
  const devopsPosts = blogsData.filter(
    (post) =>
      post.tags &&
      post.tags.some((tag) => tag.toLowerCase().includes("devops"))
  );

  return (
    <InsightsCategoryView
      title="DevOps & Platform Engineering Insights"
      subtitle="Practical guides on CI/CD, Docker, Kubernetes, and Infrastructure as Code."
      domain="devops"
      posts={devopsPosts}
    />
  );
}
