import React from 'react';
import { Outlet } from 'react-router-dom';
import { ConfigProvider, theme } from 'antd';
import Navbar from './Navbar';
import BackgroundGlow from './BackgroundGlow';

const Layout: React.FC = () => {
  return (
    <ConfigProvider theme={{ algorithm: theme.darkAlgorithm }}>
      <div className="app-container">
        <BackgroundGlow />
        <Navbar />
        <main className="content">
          <Outlet />
        </main>
      </div>
    </ConfigProvider>
  );
};

export default Layout;
