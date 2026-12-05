import { useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { SITE_CONTENT } from './content';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { Ticker } from './components/Ticker';
import { About } from './components/About';
import { Impact } from './components/Impact';
import { Experience } from './components/Experience';
import { Skills } from './components/Skills';
import { Blog, BlogArticleView, BlogIndexView } from './components/Blog';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

type BlogRoute =
  | { type: 'home' }
  | { type: 'index' }
  | { type: 'article'; slug: string };

function parseBlogRoute(hash: string): BlogRoute {
  if (hash === '#/blog' || hash === '#/blog/') {
    return { type: 'index' };
  }
  if (hash.startsWith('#/blog/')) {
    const slug = hash.slice('#/blog/'.length).replace(/\/+$/, '');
    if (slug) {
      return { type: 'article', slug };
    }
    return { type: 'index' };
  }
  return { type: 'home' };
}

export default function App() {
  const [route, setRoute] = useState<BlogRoute>(() =>
    parseBlogRoute(window.location.hash)
  );
  const cameFromIndexRef = useRef(false);
  const prevRouteTypeRef = useRef<BlogRoute['type']>(route.type);

  useEffect(() => {
    const handleHashChange = () => {
      const next = parseBlogRoute(window.location.hash);
      if (prevRouteTypeRef.current === 'index' && next.type === 'article') {
        cameFromIndexRef.current = true;
      } else if (next.type === 'home') {
        cameFromIndexRef.current = false;
      }
      prevRouteTypeRef.current = next.type;
      setRoute(next);

      if (next.type !== 'home') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else if (window.location.hash && !window.location.hash.startsWith('#/')) {
        const targetId = window.location.hash.slice(1);
        window.requestAnimationFrame(() => {
          document.getElementById(targetId)?.scrollIntoView();
        });
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const activeArticle =
    route.type === 'article'
      ? SITE_CONTENT.blog.posts.find((p) => p.slug === route.slug) ?? null
      : null;

  return (
    <MotionConfig reducedMotion="user">
      <div id="home" className="min-h-screen bg-[#111214] text-[#F2EFE8]">
        {/* Accessible Skip to Content Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#E5483D] focus:px-4 focus:py-2.5 focus:font-mono focus:text-xs focus:uppercase focus:tracking-[1.5px] focus:text-[#F2EFE8]"
        >
          Skip to content
        </a>

        <Nav />

        <main id="main-content">
          {route.type === 'index' || (route.type === 'article' && !activeArticle) ? (
            <BlogIndexView />
          ) : route.type === 'article' && activeArticle ? (
            <BlogArticleView
              post={activeArticle}
              backHref={cameFromIndexRef.current ? '#/blog' : '#blog'}
            />
          ) : (
            <>
              <Hero />
              <Ticker />
              <About />
              <Impact />
              <Experience />
              <Skills />
              <Projects />
              <Blog />
              <Contact />
            </>
          )}
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
