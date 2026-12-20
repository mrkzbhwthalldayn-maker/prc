
import type { MetadataRoute } from "next";
import { getArticles } from "@/database/articles";

const BASE_URL = "https://www.prc.ly";

const languages = ["ar", "en"];

const staticRoutes = [
  "/about",
  "/contact-us",
  "/faculty-cvs",
  "/goals",
  "/labs",
  "/organizational-structure",
  "/regulations",
  "/scientific-and-technical-consultations",
  "/train-courses",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [articles, news, research] = await Promise.all([
    getArticles({ type: ["article"] }),
    getArticles({ type: ["news"] }),
    getArticles({ type: ["research", "conference"] }),
  ]);

  const staticPages = languages.flatMap((lang) => [
    {
      url: `${BASE_URL}/${lang}`,
      changeFrequency: "weekly" as const,
      priority: 1,
    },
    ...staticRoutes.map((route) => ({
      url: `${BASE_URL}/${lang}${route}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ]);

  const articlePages = languages.flatMap((lang) =>
    articles.map((article) => ({
      url: `${BASE_URL}/${lang}/articles/${article.id}`,
      lastModified: article.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }))
  );

  const newsPages = languages.flatMap((lang) =>
    news.map((article) => ({
      url: `${BASE_URL}/${lang}/news-and-activities/${article.id}`,
      lastModified: article.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }))
  );

  const researchPages = languages.flatMap((lang) =>
    research.map((article) => ({
      url: `${BASE_URL}/${lang}/research-and-studies/${article.id}`,
      lastModified: article.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }))
  );

  return [
    ...staticPages,
    ...articlePages,
    ...newsPages,
    ...researchPages,
  ];
}
