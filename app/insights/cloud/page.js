import fs from "fs";
import path from "path";
import InsightsCategoryView from "../../components/InsightsCategoryView";

const blogsData = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), "posts/data/blogs.json"), "utf8")
);

export default function CloudInsightsPage() {
  const cloudPosts = blogsData.filter(
    (post) =>
      post.tags &&
      post.tags.some((tag) => tag.toLowerCase().includes("cloud"))
  );

  return (
    <InsightsCategoryView
      title="Multi-Cloud Architecture Insights"
      subtitle="Explore AWS, Microsoft Azure, and Google Cloud Platform engineering."
      domain="cloud"
      posts={cloudPosts}
    />
  );
}
