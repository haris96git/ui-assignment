import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

interface MainLayoutProps {
  children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
   <div className="d-flex flex-column vh-100">
      {/* Header at top */}
      <Header />

      {/* Main Body with Sidebar + Content */}
      <div className="d-flex flex-grow-1">
        <Sidebar />

        <main className="flex-grow-1 p-2">
          {children}
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
