import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { BLOG_POSTS } from "@/data/portfolio";
import { FinalCtaBanner } from "@/components/FinalCtaBanner";

export const metadata: Metadata = {
  title: "Blog & Local Business Guides | Techbird Labs Pune & PCMC",
  description:
    "Practical guides on custom business software, ERP adoption, and Google Business Profile SEO for Pune & PCMC business owners.",
};

export default function BlogIndexPage() {
  return (
    <>
      <section className="bg-navy py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orange-soft">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span>Resources &amp; Insights</span>
          </span>
          <h1 className="mt-3 font-heading text-3xl sm:text-5xl font-bold max-w-3xl">
            Techbird Labs Blog
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-200">
            Clear, jargon-free guides on software, automation, and local digital marketing for small &amp; mid-size businesses.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.slug}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="rounded-full bg-beige-light px-3 py-1 font-bold text-navy">
                      {post.category}
                    </span>
                    <span className="text-muted">{post.readTime}</span>
                  </div>
                  <h2 className="mt-4 font-heading text-xl font-bold text-navy leading-snug">
                    <Link href={`/blog/${post.slug}`} className="hover:text-orange-cta transition-colors">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-2.5 text-sm text-muted leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
                  <span className="text-muted">{post.publishedAt}</span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 font-semibold text-orange-cta hover:underline"
                  >
                    <span>Read Guide</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </>
  );
}
