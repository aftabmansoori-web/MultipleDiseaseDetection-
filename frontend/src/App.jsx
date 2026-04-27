import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home.jsx';
import Cancer from './pages/Cancer.jsx';
import Diabetes from './pages/Diabetes.jsx';
import Heart from './pages/Heart.jsx';
import Kidney from './pages/Kidney.jsx';
import Liver from './pages/Liver.jsx';
import Parkinsons from './pages/Parkinsons.jsx';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="cancer" element={<Cancer />} />
          <Route path="diabetes" element={<Diabetes />} />
          <Route path="heart" element={<Heart />} />
          <Route path="kidney" element={<Kidney />} />
          <Route path="liver" element={<Liver />} />
          <Route path="parkinsons" element={<Parkinsons />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;