import { Layout } from './components/Layout';
import { AppProvider } from './context/AppContext';
import { getBlogBySlug, getWriteupBySlug } from './lib/content';
import { RouterProvider, useRouter } from './lib/router';
import { AboutPage } from './pages/AboutPage';
import { AchievementsPage } from './pages/AchievementsPage';
import { BlogDetailPage } from './pages/BlogDetailPage';
import { BlogPage } from './pages/BlogPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PlatformsPage } from './pages/PlatformsPage';
import { WriteupDetailPage } from './pages/WriteupDetailPage';
import { WriteupsPage } from './pages/WriteupsPage';

function PageSwitch() {
  const { pathname } = useRouter();

  if (pathname === '/') {
    return <HomePage />;
  }

  if (pathname === '/writeups') {
    return <WriteupsPage />;
  }

  if (pathname.startsWith('/writeups/')) {
    const slug = decodeURIComponent(pathname.slice('/writeups/'.length));
    const writeup = getWriteupBySlug(slug);
    return writeup ? <WriteupDetailPage writeup={writeup} /> : <NotFoundPage />;
  }

  if (pathname === '/achievements') {
    return <AchievementsPage />;
  }

  if (pathname === '/about') {
    return <AboutPage />;
  }

  if (pathname === '/platforms') {
    return <PlatformsPage />;
  }

  if (pathname === '/blog') {
    return <BlogPage />;
  }

  if (pathname.startsWith('/blog/')) {
    const slug = decodeURIComponent(pathname.slice('/blog/'.length));
    const post = getBlogBySlug(slug);
    return post ? <BlogDetailPage post={post} /> : <NotFoundPage />;
  }

  if (pathname === '/contact') {
    return <ContactPage />;
  }

  return <NotFoundPage />;
}

export default function App() {
  return (
    <AppProvider>
      <RouterProvider>
        <Layout>
          <PageSwitch />
        </Layout>
      </RouterProvider>
    </AppProvider>
  );
}
