import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { BLOG_POSTS } from "@/data/portfolio";
import { FinalCtaBanner } from "@/components/FinalCtaBanner";

export async function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <>
      <article className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy hover:text-orange-cta"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to All Guides</span>
          </Link>

          <div className="mt-5 flex flex-wrap items-center gap-3 text-xs">
            <span className="rounded-full bg-beige-light px-3 py-1 font-bold text-navy">
              {post.category}
            </span>
            <span className="text-muted">{post.readTime}</span>
            <span className="text-muted">• Published {post.publishedAt}</span>
          </div>

          <h1 className="mt-4 font-heading text-3xl sm:text-4xl font-bold text-navy leading-tight">
            {post.title}
          </h1>

          <div className="mt-8 space-y-5 text-base leading-relaxed text-ink">
            {post.content.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>

          <div className="mt-12 rounded-2xl bg-beige-light p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-heading text-lg font-bold text-navy">
                Want to discuss how this applies to your business?
              </h2>
              <p className="text-sm text-muted">
                Talk to our Pune / PCMC team or request a sample screen.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-orange-cta px-5 py-3 text-sm font-semibold text-white hover:bg-orange-hover shrink-0"
            >
              <span>Let&apos;s talk</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>

      <FinalCtaBanner />
    </>
  );
}
