import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import ChapterNavbar from './ChapterNavbar';
import Footer from './Footer';

function Layout() {
  const location = useLocation();

  const isChapterPage = /^\/chapter\/\d+(\/verse\/\d+)?$/.test(location.pathname);
  const isGitaAiPage = location.pathname.toLowerCase() === '/gitaai';

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  if (isGitaAiPage) {
    return (
      <div className="gita-chat-page">
        <Navbar />
        <Outlet />
      </div>
    );
  }

  return (
    <>
      {isChapterPage ? <ChapterNavbar /> : <Navbar />}
      <Outlet />
      <Footer />
    </>
  );
}

export default Layout;
