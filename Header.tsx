import React from 'react';
import { User } from '../types';
import ThemeSwitcher from './ThemeSwitcher';

interface HeaderProps {
    searchQuery: string;
    setSearchQuery: (query: string) => void;
    currentUser: User;
    onLogout: () => void;
    theme: string;
    setTheme: (theme: string) => void;
}

const Header: React.FC<HeaderProps> = ({ searchQuery, setSearchQuery, currentUser, onLogout, theme, setTheme }) => {
  return (
    <header className="bg-white dark:bg-gray-800 p-4 flex justify-between items-center shadow-md z-10 shrink-0">
      <div className="flex items-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-srm-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path d="M12 14l9-5-9-5-9 5 9 5z" />
          <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-9.998 12.078 12.078 0 01.665-6.479L12 14z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-9.998 12.078 12.078 0 01.665-6.479L12 14z" />
        </svg>
        <h1 className="text-xl font-bold text-gray-800 dark:text-white ml-3">SRM Event Hub</h1>
      </div>
      <div className="relative w-1/3">
        <input
          type="text"
          placeholder="Search for events..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border rounded-full bg-gray-100 dark:bg-white dark:text-gray-900 border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-srm-blue"
        />
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
      <div className="flex items-center space-x-4">
        <a href="#/registrations" className="hidden md:inline px-3 py-2 rounded bg-gray-100 dark:bg-gray-700 text-sm text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600">My Registrations</a>
        <a href="#/calendar" className="hidden md:inline px-3 py-2 rounded bg-gray-100 dark:bg-gray-700 text-sm text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600">Calendar</a>
        {currentUser.role === 'admin' && (
          <a href="#/admin" className="hidden md:inline px-3 py-2 rounded bg-yellow-100 dark:bg-yellow-700/30 text-sm text-yellow-800 dark:text-yellow-200 hover:bg-yellow-200 dark:hover:bg-yellow-700">Admin</a>
        )}
        <ThemeSwitcher theme={theme} setTheme={setTheme} />
        <div className="text-right">
            <span className="text-gray-800 dark:text-gray-200 font-semibold">Welcome, {currentUser.name}!</span>
            <p className="text-xs text-gray-500 dark:text-gray-400">Role: {currentUser.role}</p>
        </div>
        <img src={`https://i.pravatar.cc/40?u=${currentUser.id}`} alt="User profile" className="h-10 w-10 rounded-full" />
        <button onClick={onLogout} title="Logout" className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-600 dark:text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
        </button>
      </div>
    </header>
  );
};

export default Header;