
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';

// Pages
import HomePage from './pages/HomePage';
import ServicePage from './pages/ServicePage';
import LocationPage from './pages/LocationPage';
import ContactPage from './pages/ContactPage';

// Individual Service Pages
import BathroomPlumbingPage from './pages/services/BathroomPlumbingPage';
import ToiletRepairReplacePage from './pages/services/ToiletRepairReplacePage';
import FaucetRepairReplacePage from './pages/services/FaucetRepairReplacePage';
import WaterHeaterServicePage from './pages/services/WaterHeaterServicePage';
import EmergencyPlumbingPage from './pages/services/EmergencyPlumbingPage';
import KitchenPlumbingPage from './pages/services/KitchenPlumbingPage';
import DrainCleaningPage from './pages/services/DrainCleaningPage';
import GarbageDisposalPage from './pages/services/GarbageDisposalPage';
import SinkReplacementPage from './pages/services/SinkReplacementPage';
import TubShowerReplacePage from './pages/services/TubShowerReplacePage';
import LeakDetectionRepairPage from './pages/services/LeakDetectionRepairPage';
import PipeRepairReplacementPage from './pages/services/PipeRepairReplacementPage';

// Individual Location Pages  
import NashvillePage from './pages/locations/NashvillePage';
import FranklinPage from './pages/locations/FranklinPage';
import BrentwoodPage from './pages/locations/BrentwoodPage';
import MurfreesboroPage from './pages/locations/MurfreesboroPage';
import MtJulietPage from './pages/locations/MtJulietPage';
import NolenvillePage from './pages/locations/NolenvillePage';
import HendersonvillePage from './pages/locations/HendersonvillePage';
import HermitagePage from './pages/locations/HermitagePage';
import LaVergnePage from './pages/locations/LaVergnePage';
import OldHickoryPage from './pages/locations/OldHickoryPage';
import BellevuePage from './pages/locations/BellevuePage';
import ArringtonPage from './pages/locations/ArringtonPage';

function App() {
  return (
    <HelmetProvider>
      <Router>
        <div className="App">
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              
              {/* Individual Service Pages per MASTER_CONTEXT sitemap */}
              <Route path="/services/bathroom-plumbing" element={<BathroomPlumbingPage />} />
              <Route path="/services/toilet-repair-replace" element={<ToiletRepairReplacePage />} />
              <Route path="/services/faucet-repair-replace" element={<FaucetRepairReplacePage />} />
              <Route path="/services/water-heater-service" element={<WaterHeaterServicePage />} />
              <Route path="/services/emergency-plumbing" element={<EmergencyPlumbingPage />} />
              <Route path="/services/kitchen-plumbing" element={<KitchenPlumbingPage />} />
              <Route path="/services/drain-cleaning" element={<DrainCleaningPage />} />
              <Route path="/services/garbage-disposal-repair" element={<GarbageDisposalPage />} />
              <Route path="/services/sink-replacement" element={<SinkReplacementPage />} />
              <Route path="/services/shower-tub-services" element={<TubShowerReplacePage />} />
              <Route path="/services/leak-detection-repair" element={<LeakDetectionRepairPage />} />
              <Route path="/services/pipe-repair-replacement" element={<PipeRepairReplacementPage />} />
              
              {/* Individual Location Pages per MASTER_CONTEXT sitemap */}
              <Route path="/locations/nashville-location" element={<NashvillePage />} />
              <Route path="/locations/franklin-location" element={<FranklinPage />} />
              <Route path="/locations/brentwood-location" element={<BrentwoodPage />} />
              <Route path="/locations/murfreesboro-location" element={<MurfreesboroPage />} />
              <Route path="/locations/mt-juliet-location" element={<MtJulietPage />} />
              <Route path="/locations/nolensville-location" element={<NolenvillePage />} />
              <Route path="/locations/hendersonville-location" element={<HendersonvillePage />} />
              <Route path="/locations/hermitage-location" element={<HermitagePage />} />
              <Route path="/locations/lavergne-location" element={<LaVergnePage />} />
              <Route path="/locations/old-hickory-location" element={<OldHickoryPage />} />
              <Route path="/locations/bellevue-location" element={<BellevuePage />} />
              <Route path="/locations/arrington-location" element={<ArringtonPage />} />
              
              {/* Fallback to template pages for any remaining services/locations */}
              <Route path="/services/:serviceSlug" element={<ServicePage />} />
              <Route path="/locations/:locationSlug" element={<LocationPage />} />
              
              <Route path="/contact" element={<ContactPage />} />
              
              {/* Redirect old Wix URLs if needed */}
              <Route path="/services" element={<HomePage />} />
              <Route path="/locations" element={<HomePage />} />
            </Routes>
          </main>
        </div>
      </Router>
    </HelmetProvider>
  );
}

export default App;