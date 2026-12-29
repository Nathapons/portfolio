import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import BackgroundGlow from './BackgroundGlow';

const Layout: React.FC = () => {
  return (
    <div className="app-container">
      <BackgroundGlow />
      <Navbar />
      <main className="content">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
