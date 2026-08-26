import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Team from './pages/Team'
import Programs from './pages/Programs'
import Events from './pages/Events'
import Podcast from './pages/Podcast'
import Sustainability from './pages/Sustainability'
import Careers from './pages/Careers'
import Blog from './pages/Blog'
import Legal from './pages/Legal'
import Contact from './pages/Contact'
import Store from './pages/Store'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/team" element={<Team />} />
        <Route path="/programs" element={<Programs />} />
        <Route path="/events" element={<Events />} />
        <Route path="/podcast" element={<Podcast />} />
        <Route path="/sustainability" element={<Sustainability />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/legal/:page?" element={<Legal />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/store" element={<Store />} />
      </Routes>
    </Layout>
  )
}
