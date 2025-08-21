import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Search, 
  Briefcase, 
  MessageSquare, 
  Settings,
  Brain
} from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();

  const navItems = [
    { path: '/app', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/app/find-talent', icon: Search, label: 'Find Talent' },
    { path: '/app/jobs', icon: Briefcase, label: 'Job Postings' },
    { path: '/app/outreach', icon: MessageSquare, label: 'Outreach' },
    { path: '/app/settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="w-64 bg-surface shadow-card h-screen">
      <div className="p-lg border-b border-gray-100">
        <div className="flex items-center gap-2">
          <Brain className="h-8 w-8 text-accent" />
          <span className="text-xl font-bold text-primary">SkillMatch AI</span>
        </div>
      </div>
      
      <nav className="p-lg">
        <div className="sidebar-nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`sidebar-nav-item ${isActive ? 'active' : ''}`}
              >
                <Icon className="h-5 w-5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
};

export default Sidebar;