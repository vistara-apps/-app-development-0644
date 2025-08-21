import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAuth } from '../contexts/AuthContext';
import { LogOut, User } from 'lucide-react';

const Header = () => {
  const { user, signOut } = useAuth();

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <header className="bg-surface border-b border-gray-100 px-lg py-md">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-primary">Welcome back!</h1>
          <p className="text-text-secondary">Find and connect with top tech talent</p>
        </div>
        
        <div className="flex items-center gap-4">
          <ConnectButton />
          
          <div className="flex items-center gap-2 text-text-secondary">
            <User className="h-4 w-4" />
            <span>{user?.email}</span>
          </div>
          
          <button
            onClick={handleSignOut}
            className="flex items-center gap-2 text-text-secondary hover:text-primary transition-colors"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;