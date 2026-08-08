import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import ModellingDetails from './pages/ModellingDetails';
import WhoCanStart from './pages/WhoCanStart';
import Requirements from './pages/Requirements';

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/modelling" element={<ModellingDetails />} />
        <Route path="/modelling-2" element={<WhoCanStart />} />
        <Route path="/modelling-3" element={<Requirements />} />
      </Routes>
      <Footer />
      <div
        className="icon-btn back-to-top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        title="Az oldal teteje"
      >
        ↑
      </div>
    </Router>
  );
}

export default App;
