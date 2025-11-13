import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import HomePage from './pages/HomePage';
import ResidencyCalculator from './pages/ResidencyCalculator';
import TaxCalculator from './pages/TaxCalculator';
import CountryDatabase from './pages/CountryDatabase';
import CountryComparison from './pages/CountryComparison';
import YearPlanner from './pages/YearPlanner';
import Footer from './components/Footer';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/residency" element={<ResidencyCalculator />} />
            <Route path="/tax-calculator" element={<TaxCalculator />} />
            <Route path="/countries" element={<CountryDatabase />} />
            <Route path="/compare" element={<CountryComparison />} />
            <Route path="/planner" element={<YearPlanner />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
