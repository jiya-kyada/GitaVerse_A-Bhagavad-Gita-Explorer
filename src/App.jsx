import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './Layout.jsx';
import HomePage from './HomePage.jsx';
import AboutGita from './AboutGita.jsx';
import Quotes from './Quotes.jsx';
import GitaAI from './GitaAi.jsx';
import Donate from './Donate.jsx';
import GitaChapterDetail from './GitaChapterDetail.jsx';
import GitaChapters from './GitaChapters.jsx';
import GetVerseDetail from './GetVerseDetail.jsx';
import MobileApp from './MobileApp.jsx';
import Acknowledgements from './Acknowledgements.jsx';
import ApiDocs from './ApiDocs.jsx';
import Privacy from './Privacy.jsx';
import Terms from './Terms.jsx';
import Contact from './Contact.jsx';
import { AppProvider } from './AppContext.jsx';

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="/AboutGita" element={<AboutGita />} />
            <Route path="/Quotes" element={<Quotes />} />
            <Route path="/GitaAi" element={<GitaAI />} />
            <Route path="/Donate" element={<Donate />} />
            <Route path="/chapters" element={<GitaChapters />} />
            <Route path="/chapter/:chapterId" element={<GitaChapterDetail />} />
            <Route path="/chapter/:chapterId/verse/:verseId" element={<GetVerseDetail />} />
            <Route path="/app" element={<MobileApp />} />
            <Route path="/acknowledgements" element={<Acknowledgements />} />
            <Route path="/api" element={<ApiDocs />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/contact" element={<Contact />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
