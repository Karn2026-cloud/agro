import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import LoadingScreen from './LoadingScreen';
import Layout from './Layout';
import Home from './Home';
import Explore from './Explore';
import PropertyDetails from './PropertyDetails';
import Dining from './Dining';
import Farmers from './Farmers';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1600);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <LoadingScreen key="loader" />}
      </AnimatePresence>

      {!loading && (
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Home />} />
              <Route path="/explore" element={<Explore />} />
              <Route path="/property/:id" element={<PropertyDetails />} />
              <Route path="/dining" element={<Dining />} />
              <Route path="/farmers" element={<Farmers />} />
            </Route>
          </Routes>
        </BrowserRouter>
      )}
    </>
  );
}