import fs from "fs";
import path from "path";
import InsightsCategoryView from "../../components/InsightsCategoryView";

const blogsData = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), "posts/data/blogs.json"), "utf8")
);

export default function AiInsightsPage() {
  const aiPosts = blogsData.filter(
    (post) =>
      post.tags && post.tags.some((tag) => tag.toLowerCase().includes("ai"))
  );

  return (
    <InsightsCategoryView
      title="AI & Generative AI Insights"
      subtitle="Latest articles on Artificial Intelligence, Machine Learning, and Generative AI."
      domain="ai"
      posts={aiPosts}
    />
  );
}
