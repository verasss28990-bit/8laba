import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from '../Header/Header';
import SideMenu from '../SideMenu/SideMenu';
import Footer from '../Footer/Footer';
import Home from '../../pages/Home/Home';
import About from '../../pages/About/About';
import Profile from '../../pages/Profile/Profile';
import Labs from '../../pages/Labs/Labs';
import LabDetail from '../../pages/Labs/LabDetail';

const MainLayout = () => {
  return (
    <>
      <Header />
      <SideMenu />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/labs" element={<Labs />} />
          <Route path="/lab/:id" element={<LabDetail />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
};

export default MainLayout;