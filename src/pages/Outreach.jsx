import React, { useState } from 'react';
import { MessageSquare, Calendar, CheckCircle, Clock, AlertCircle } from 'lucide-react';

const Outreach = () => {
  const [filter, setFilter] = useState('all');

  const mockOutreach = [
    {
      outreachId: '1',
      candidateName: 'Sarah Chen',
      candidateEmail: 'sarah.chen@email.com',
      jobTitle: 'Senior Blockchain Developer',
      message: 'Hi Sarah, I came across your profile and was impressed by your Solidity and Rust experience...',
      sentTimestamp: '2024-01-15T10:30:00Z',
      status: 'sent',
      responseReceived: false
    },
    {
      outreachId: '2',
      candidateName: 'Marcus Rodriguez',
      candidateEmail: 'marcus.r@email.com',
      jobTitle: 'Full-Stack Engineer',
      message: 'Hello Marcus, Your background in React and TypeScript makes you an excellent fit...',
      sentTimestamp: '2024-01-14T14:15:00Z',
      status: 'responded',
      responseReceived: true
    },
    {
      outreachId: '3',
      candidateName: 'Priya Patel',
      candidateEmail: 'priya.patel@email.com',
      jobTitle: 'AI/ML Engineer',
      message: 'Dear Priya, We\'re building an exciting ML platform and would love to discuss...',
      sentTimestamp: '2024-01-13T09:45:00Z',
      status: 'viewed',
      responseReceived: false
    },
    {
      outreachId: '4',
      candidateName: 'Alex Thompson',
      candidateEmail: 'alex.thompson@email.com',
      jobTitle: 'DevOps Engineer',
      message: 'Hi Alex, Your experience with Kubernetes and Go caught our attention...',
      sentTimestamp: '2024-01-12T16:20:00Z',
      status: 'pending',
      responseReceived: false
    }
  ];

  const getStatusIcon = (status) => {
    switch (status) {
      case 'sent':
        return <MessageSquare className="h-4 w-4 text-blue-600" />;
      case 'viewed':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'responded':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <AlertCircle className="h-4 w-4 text-gray-600" />;
      default:
        return <MessageSquare className="h-4 w-4 text-gray-600" />;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'sent':
        return 'Sent';
      case 'viewed':
        return 'Viewed';
      case 'responded':
        return 'Responded';
      case 'pending':
        return 'Pending';
      default:
        return 'Unknown';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'sent':
        return 'text-blue-600 bg-blue-50';
      case 'viewed':
        return 'text-yellow-600 bg-yellow-50';
      case 'responded':
        return 'text-green-600 bg-green-50';
      case 'pending':
        return 'text-gray-600 bg-gray-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const filteredOutreach = mockOutreach.filter(item => {
    if (filter === 'all') return true;
    return item.status === filter;
  });

  const stats = {
    total: mockOutreach.length,
    sent: mockOutreach.filter(item => item.status === 'sent').length,
    responded: mockOutreach.filter(item => item.status === 'responded').length,
    responseRate: Math.round((mockOutreach.filter(item => item.status === 'responded').length / mockOutreach.length) * 100)
  };

  return (
    <div className="space-y-lg">
      <div>
        <h1 className="text-3xl font-bold text-primary mb-2">Outreach</h1>
        <p className="text-text-secondary">Track your candidate outreach messages and responses</p>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-lg">
        <div className="card">
          <div className="text-2xl font-bold text-primary">{stats.total}</div>
          <div className="text-text-secondary">Total Messages</div>
        </div>
        <div className="card">
          <div className="text-2xl font-bold text-blue-600">{stats.sent}</div>
          <div className="text-text-secondary">Messages Sent</div>
        </div>
        <div className="card">
          <div className="text-2xl font-bold text-green-600">{stats.responded}</div>
          <div className="text-text-secondary">Responses</div>
        </div>
        <div className="card">
          <div className="text-2xl font-bold text-accent">{stats.responseRate}%</div>
          <div className="text-text-secondary">Response Rate</div>
        </div>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-primary">Filter by status:</span>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-3 py-1 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-accent"
          >
            <option value="all">All Messages</option>
            <option value="pending">Pending</option>
            <option value="sent">Sent</option>
            <option value="viewed">Viewed</option>
            <option value="responded">Responded</option>
          </select>
        </div>
      </div>

      {/* Outreach List */}
      <div className="space-y-md">
        {filteredOutreach.map((item) => (
          <div key={item.outreachId} className="card">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-semibold text-primary">{item.candidateName}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${getStatusColor(item.status)}`}>
                    {getStatusIcon(item.status)}
                    {getStatusText(item.status)}
                  </span>
                </div>
                
                <div className="text-sm text-text-secondary mb-2">
                  <span className="font-medium">Position:</span> {item.jobTitle}
                </div>
                
                <div className="text-sm text-text-secondary mb-md">
                  <span className="font-medium">Email:</span> {item.candidateEmail}
                </div>
                
                <div className="bg-gray-50 p-md rounded-md mb-md">
                  <p className="text-sm text-text-secondary">
                    {item.message.length > 150 
                      ? `${item.message.substring(0, 150)}...` 
                      : item.message
                    }
                  </p>
                </div>
                
                <div className="flex items-center gap-1 text-sm text-text-secondary">
                  <Calendar className="h-4 w-4" />
                  <span>Sent {new Date(item.sentTimestamp).toLocaleString()}</span>
                </div>
              </div>
              
              <div className="ml-md">
                <button className="btn btn-secondary text-sm">
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredOutreach.length === 0 && (
        <div className="card text-center py-xl">
          <MessageSquare className="h-12 w-12 text-text-secondary mx-auto mb-md" />
          <h3 className="font-medium text-primary mb-2">No outreach messages found</h3>
          <p className="text-text-secondary">
            {filter === 'all' 
              ? 'Start by finding candidates and generating outreach messages.'
              : `No messages with status "${filter}" found.`
            }
          </p>
        </div>
      )}
    </div>
  );
};

export default Outreach;