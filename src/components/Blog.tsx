import React from 'react';
import { SITE_CONTENT, type BlogPost } from '../content';
import { Reveal } from './Reveal';
import { DarkSectionHeader } from './DarkSectionHeader';

const UpRightArrowIcon: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    width="14"
    height="14"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      strokeLinejoin="miter"
    />
  </svg>
);

const RightArrowIcon: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 18 14"
    fill="none"
    width="16"
    height="12"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M1 7H16M16 7L11 2M16 7L11 12"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="square"
      strokeLinejoin="miter"
    />
  </svg>
);

const BlogCard: React.FC<{ post: BlogPost }> = ({ post }) => (
  <article className="flex h-full flex-col justify-between bg-transparent border border-[#3A3B3E] rounded-none p-[26px]">
    <div>
      {/* Top row: index label & date in JetBrains Mono */}
      <div className="flex items-center justify-between gap-4 font-mono text-[11px] leading-none">
        <span className="uppercase tracking-[1px] text-[#E5483D]">
          {post.indexLabel}
        </span>
        <time className="text-[#A8A29A] tabular-nums">{post.date}</time>
      </div>

      {/* Title */}
      <h3 className="mt-[36px] font-display text-[24px] sm:text-[26px] font-bold leading-[1.15] tracking-[-0.5px] text-[#F2EFE8]">
        {post.title}
      </h3>

      {/* Summary */}
      <p className="mt-[16px] text-[15px] leading-[1.7] text-[#B5B0A8]">
        {post.summary}
      </p>
    </div>

    {/* Pinned bottom button */}
    <div className="mt-[32px]">
      <a
        href={`#/blog/${post.slug}`}
        aria-label={`Read article: ${post.title}`}
        className="group inline-flex items-center gap-[12px] border border-[#E5483D] rounded-none px-[14px] py-[12px] bg-transparent text-[13px] font-bold text-[#F2EFE8] transition-colors duration-200 hover:bg-[#2A1514] focus-visible:bg-[#2A1514] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5483D] motion-reduce:transition-none"
      >
        <span>Read article</span>
        <UpRightArrowIcon className="shrink-0 text-[#F2EFE8] transition-transform duration-200 group-hover:translate-x-[2px] group-hover:-translate-y-[2px] group-focus-visible:translate-x-[2px] group-focus-visible:-translate-y-[2px] motion-reduce:transition-none motion-reduce:transform-none" />
      </a>
    </div>
  </article>
);

export const Blog: React.FC = () => {
  const { blog } = SITE_CONTENT;
  const latestPosts = blog.posts.slice(0, 3);

  return (
    <section
      id="blog"
      aria-labelledby="blog-heading"
      className="w-full bg-[#111214] text-[#F2EFE8] py-[80px]"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal>
          <DarkSectionHeader
            id="blog-heading"
            heading={blog.heading}
            subtitle={blog.subtitle}
          />
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[28px] items-stretch">
            {latestPosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-[36px]">
            <a
              href="#/blog"
              aria-label="All posts"
              className="group inline-flex items-center gap-2.5 border-b border-[#F2EFE8] pb-1 text-[15px] text-[#F2EFE8] transition-colors duration-200 hover:border-[#E5483D] focus-visible:border-[#E5483D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5483D] motion-reduce:transition-none"
            >
              <span>All posts</span>
              <RightArrowIcon className="text-[#F2EFE8] transition-colors duration-200 group-hover:text-[#E5483D] group-focus-visible:text-[#E5483D] motion-reduce:transition-none" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export const BlogIndexView: React.FC = () => {
  const { blog } = SITE_CONTENT;

  return (
    <section
      aria-labelledby="blog-index-heading"
      className="w-full min-h-[75vh] bg-[#111214] text-[#F2EFE8] py-[80px]"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div>
          <a
            href="#blog"
            className="inline-flex items-center gap-2 border-b border-[#A8A29A] pb-1 text-[13px] font-mono uppercase tracking-[1px] text-[#A8A29A] transition-colors duration-200 hover:border-[#E5483D] hover:text-[#F2EFE8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5483D]"
          >
            Back to portfolio
          </a>
        </div>

        <div className="mt-10">
          <DarkSectionHeader
            id="blog-index-heading"
            heading={blog.heading}
            subtitle={blog.subtitle}
            as="h1"
          />
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[28px] items-stretch">
          {blog.posts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
};

export const BlogArticleView: React.FC<{
  post: BlogPost;
  backHref: string;
}> = ({ post, backHref }) => {
  return (
    <article
      aria-labelledby="article-page-title"
      className="w-full min-h-[75vh] bg-[#111214] text-[#F2EFE8] py-[80px]"
    >
      <div className="mx-auto max-w-[760px] px-5 sm:px-8">
        <div>
          <a
            href={backHref}
            className="inline-flex items-center gap-2 border-b border-[#A8A29A] pb-1 font-mono text-[11px] uppercase tracking-[1px] text-[#A8A29A] transition-colors duration-200 hover:border-[#E5483D] hover:text-[#F2EFE8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5483D]"
          >
            Back to blog
          </a>
        </div>

        <header className="mt-10 pb-8 border-b border-[#3A3B3E]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] leading-none">
            <span className="uppercase tracking-[1px] text-[#E5483D]">
              {post.indexLabel}
            </span>
            <span aria-hidden="true" className="text-[#3A3B3E]">
              ·
            </span>
            <time className="text-[#A8A29A] tabular-nums">{post.date}</time>
            <span aria-hidden="true" className="text-[#3A3B3E]">
              ·
            </span>
            <span className="text-[#A8A29A]">{post.readTime}</span>
          </div>

          <h1
            id="article-page-title"
            className="mt-6 font-display text-3xl sm:text-[42px] font-bold leading-[1.12] tracking-[-0.5px] text-[#F2EFE8]"
          >
            {post.title}
          </h1>
          <div
            aria-hidden="true"
            className="mt-5 h-[4px] w-[56px] bg-[#E5483D]"
          />
        </header>

        <div className="mt-8 space-y-5 text-[16px] sm:text-[17px] leading-[1.75] text-[#B5B0A8]">
          {post.paragraphs.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-[#3A3B3E]">
          <a
            href={backHref}
            className="inline-flex items-center gap-2 border border-[#E5483D] rounded-none px-[14px] py-[12px] text-[13px] font-bold text-[#F2EFE8] transition-colors duration-200 hover:bg-[#2A1514] focus-visible:bg-[#2A1514] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5483D]"
          >
            Back to blog
          </a>
        </div>
      </div>
    </article>
  );
};
