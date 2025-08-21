import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Briefcase, MessageSquare, TrendingUp, Users, Star } from 'lucide-react';

const Dashboard = () => {
  const stats = [
    {
      label: 'Searches This Month',
      value: '23',
      limit: '50',
      icon: Search,
      color: 'text-blue-600'
    },
    {
      label: 'Active Job Postings',
      value: '8',
      icon: Briefcase,
      color: 'text-green-600'
    },
    {
      label: 'Outreach Messages',
      value: '45',
      limit: '100',
      icon: MessageSquare,
      color: 'text-purple-600'
    },
    {
      label: 'Response Rate',
      value: '32%',
      icon: TrendingUp,
      color: 'text-orange-600'
    }
  ];

  const recentMatches = [
    {
      name: 'Sarah Chen',
      skills: ['Solidity', 'Rust', 'Smart Contracts'],
      score: 94,
      jobTitle: 'Senior Blockchain Developer'
    },
    {
      name: 'Marcus Rodriguez',
      skills: ['React', 'TypeScript', 'GraphQL'],
      score: 89,
      jobTitle: 'Full-Stack Engineer'
    },
    {
      name: 'Priya Patel',
      skills: ['Python', 'ML', 'TensorFlow'],
      score: 87,
      jobTitle: 'AI/ML Engineer'
    }
  ];

  return (
    <div className="space-y-lg">
      <div>
        <h1 className="text-3xl font-bold text-primary mb-2">Dashboard</h1>
        <p className="text-text-secondary">Overview of your recruiting activity</p>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-lg">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="card">
              <div className="flex items-center justify-between mb-2">
                <Icon className={`h-5 w-5 ${stat.color}`} />
                {stat.limit && (
                  <span className="text-xs text-text-secondary">
                    of {stat.limit}
                  </span>
                )}
              </div>
              <div className="text-2xl font-bold text-primary mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-text-secondary">
                {stat.label}
              </div>
              {stat.limit && (
                <div className="mt-2 bg-gray-100 rounded-full h-1">
                  <div 
                    className="bg-accent h-1 rounded-full"
                    style={{ 
                      width: `${(parseInt(stat.value) / parseInt(stat.limit)) * 100}%` 
                    }}
                  ></div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h2 className="text-xl font-semibold text-primary mb-md">Quick Actions</h2>
        <div className="grid md:grid-cols-3 gap-md">
          <Link to="/app/find-talent" className="btn btn-primary">
            <Search className="h-4 w-4" />
            Find Talent
          </Link>
          <Link to="/app/jobs" className="btn btn-secondary">
            <Briefcase className="h-4 w-4" />
            Create Job Posting
          </Link>
          <Link to="/app/outreach" className="btn btn-secondary">
            <MessageSquare className="h-4 w-4" />
            View Outreach
          </Link>
        </div>
      </div>

      {/* Recent Matches */}
      <div className="card">
        <div className="flex items-center justify-between mb-md">
          <h2 className="text-xl font-semibold text-primary">Recent Top Matches</h2>
          <Link to="/app/find-talent" className="text-accent hover:underline">
            View All
          </Link>
        </div>
        
        <div className="space-y-md">
          {recentMatches.map((match, index) => (
            <div key={index} className="flex items-center justify-between p-md bg-gray-50 rounded-md">
              <div>
                <div className="font-medium text-primary">{match.name}</div>
                <div className="text-sm text-text-secondary mb-1">{match.jobTitle}</div>
                <div className="flex gap-1">
                  {match.skills.slice(0, 3).map((skill, skillIndex) => (
                    <span 
                      key={skillIndex}
                      className="px-2 py-0.5 bg-accent/10 text-accent rounded text-xs"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="flex items-center gap-1 text-accent">
                <Star className="h-4 w-4 fill-current" />
                <span className="font-medium">{match.score}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;