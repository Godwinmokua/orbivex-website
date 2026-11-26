import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QuoteProvider } from './contexts/QuoteContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Solutions from './pages/Solutions';
import Industries from './pages/Industries';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Technologies from './pages/Technologies';
import Insights from './pages/Insights';
import ArticleDetail from './pages/ArticleDetail';
import Careers from './pages/Careers';
import Contact from './pages/Contact';
import { PrivacyPolicy, TermsAndConditions } from './pages/LegalPages';
import NotFound from './pages/NotFound';

export function App() {
  return (
    <BrowserRouter>
      <QuoteProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/solutions" element={<Solutions />} />
            <Route path="/industries" element={<Industries />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
            <Route path="/technologies" element={<Technologies />} />
            <Route path="/insights" element={<Insights />} />
            <Route path="/insights/:slug" element={<ArticleDetail />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsAndConditions />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </QuoteProvider>
    </BrowserRouter>
  );
}

export default App;
