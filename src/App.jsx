import { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Home, Library, Settings, Search } from 'lucide-react';
import HomeView from './views/HomeView';
import LibraryView from './views/LibraryView';
import SettingsView from './views/SettingsView';
import SearchView from './views/SearchView';
import DetailView from './views/DetailView';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [searchText, setSearchText] = useState('');
  const location = useLocation();

  // Hide tab bar on detail view
  const isDetailView = location.pathname.startsWith('/detail');

  const tabs = [
    { id: 'home', label: 'Home', icon: Home, path: '/' },
    { id: 'library', label: 'Library', icon: Library, path: '/library' },
    { id: 'settings', label: 'Settings', icon: Settings, path: '/settings' },
    { id: 'search', label: 'Search', icon: Search, path: '/search' },
  ];

  const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component;

  return (
    <div className="app-container">
      {/* Main Content Area */}
      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomeView />} />
          <Route path="/library" element={<LibraryView />} />
          <Route path="/settings" element={<SettingsView />} />
          <Route path="/search" element={<SearchView searchText={searchText} />} />
          <Route path="/detail/:mediaType/:id" element={<DetailView />} />
        </Routes>
      </main>

      {/* iOS-style Tab Bar - Hidden on detail view */}
      {!isDetailView && (
        <nav className="tab-bar">
          <div className="tab-bar-background"></div>
          <div className="tab-bar-content">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`tab-button ${isActive ? 'active' : ''}`}
                >
                  <div className="tab-icon-wrapper">
                    <Icon
                      size={24}
                      className="tab-icon"
                      strokeWidth={isActive ? 2.5 : 2}
                    />
                  </div>
                  <span className="tab-label">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
}

export default App;
