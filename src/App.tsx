import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AppProvider } from '@/context/AppContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Landing from '@/pages/Landing';
import Wizard from '@/pages/Wizard';
import Results from '@/pages/Results';
import RouteDetail from '@/pages/RouteDetail';
import Checkout from '@/pages/Checkout';
import Ticket from '@/pages/Ticket';
import Verify from '@/pages/Verify';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6">
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/wizard" element={<Wizard />} />
              <Route path="/results" element={<Results />} />
              <Route path="/route/:id" element={<RouteDetail />} />
              <Route path="/checkout/:id" element={<Checkout />} />
              <Route path="/ticket/:ticketId" element={<Ticket />} />
              <Route path="/verify/:ticketId" element={<Verify />} />
              <Route path="*" element={<Landing />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}
