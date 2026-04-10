import React from 'react';
import { ShieldCheckIcon, LogOutIcon } from './icons';

interface HeaderProps {
    onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ onLogout }) => {
  return (
    <header className="bg-brand-surface border-b border-brand-border sticky top-0 z-20">
      <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-4">
            <ShieldCheckIcon className="h-8 w-8 text-brand-primary" />
            <h1 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
              Threat Intelligence Platform
            </h1>
          </div>
          <div className="flex items-center gap-6">
            <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <p className="pl-7 text-sm text-green-400 font-medium">Live Feed</p>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 text-brand-text-alt hover:text-white transition-colors duration-200"
              aria-label="Log out"
            >
              <LogOutIcon className="h-5 w-5" />
              <span className="text-sm font-medium hidden sm:block">Log Out</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;