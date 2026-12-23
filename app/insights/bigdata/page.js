import fs from "fs";
import path from "path";
import InsightsCategoryView from "../../components/InsightsCategoryView";

const blogsData = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), "posts/data/blogs.json"), "utf8")
);

export default function BigDataInsightsPage() {
  const bigDataPosts = blogsData.filter(
    (post) =>
      post.tags &&
      post.tags.some(
        (tag) =>
          tag.toLowerCase().includes("big") ||
          tag.toLowerCase().includes("data")
      )
  );

  return (
    <InsightsCategoryView
      title="Big Data & Engineering Insights"
      subtitle="Architecture articles covering Data Lakes, Apache Spark, Databricks, and Analytics."
      domain="bigdata"
      posts={bigDataPosts}
    />
  );
}
