import React, { useState } from 'react';
import { Plus, Briefcase, Calendar, Users, Search } from 'lucide-react';

const JobPostings = () => {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    requiredSkills: '',
    technicalStack: ''
  });

  const mockJobs = [
    {
      jobId: '1',
      title: 'Senior Blockchain Developer',
      description: 'Looking for an experienced Solidity developer to build DeFi protocols...',
      requiredSkills: ['Solidity', 'Rust', 'Smart Contracts', 'DeFi'],
      technicalStack: 'Ethereum, Hardhat, React',
      postedDate: '2024-01-15',
      candidates: 12
    },
    {
      jobId: '2',
      title: 'Full-Stack Engineer',
      description: 'We need a versatile developer comfortable with modern web technologies...',
      requiredSkills: ['React', 'TypeScript', 'Node.js', 'GraphQL'],
      technicalStack: 'React, TypeScript, Node.js, PostgreSQL',
      postedDate: '2024-01-12',
      candidates: 8
    },
    {
      jobId: '3',
      title: 'AI/ML Engineer',
      description: 'Join our team to build cutting-edge machine learning systems...',
      requiredSkills: ['Python', 'TensorFlow', 'MLOps', 'AWS'],
      technicalStack: 'Python, TensorFlow, Docker, AWS',
      postedDate: '2024-01-10',
      candidates: 15
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Creating job posting:', formData);
    setShowCreateForm(false);
    setFormData({
      title: '',
      description: '',
      requiredSkills: '',
      technicalStack: ''
    });
  };

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="space-y-lg">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-primary mb-2">Job Postings</h1>
          <p className="text-text-secondary">Manage your active job postings and requirements</p>
        </div>
        
        <button
          onClick={() => setShowCreateForm(true)}
          className="btn btn-primary"
        >
          <Plus className="h-4 w-4" />
          Create Job Posting
        </button>
      </div>

      {/* Create Job Form */}
      {showCreateForm && (
        <div className="card">
          <h2 className="text-xl font-semibold text-primary mb-md">Create New Job Posting</h2>
          
          <form onSubmit={handleSubmit} className="space-y-md">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-primary mb-1">
                Job Title
              </label>
              <input
                id="title"
                name="title"
                type="text"
                value={formData.title}
                onChange={handleChange}
                className="input"
                placeholder="e.g., Senior Blockchain Developer"
                required
              />
            </div>

            <div>
              <label htmlFor="description" className="block text-sm font-medium text-primary mb-1">
                Job Description
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="input h-24 resize-none"
                placeholder="Describe the role, responsibilities, and what you're looking for..."
                required
              />
            </div>

            <div>
              <label htmlFor="requiredSkills" className="block text-sm font-medium text-primary mb-1">
                Required Skills
              </label>
              <input
                id="requiredSkills"
                name="requiredSkills"
                type="text"
                value={formData.requiredSkills}
                onChange={handleChange}
                className="input"
                placeholder="e.g., Solidity, Rust, Smart Contracts, DeFi (comma-separated)"
                required
              />
            </div>

            <div>
              <label htmlFor="technicalStack" className="block text-sm font-medium text-primary mb-1">
                Technical Stack
              </label>
              <input
                id="technicalStack"
                name="technicalStack"
                type="text"
                value={formData.technicalStack}
                onChange={handleChange}
                className="input"
                placeholder="e.g., Ethereum, Hardhat, React, Node.js"
                required
              />
            </div>

            <div className="flex gap-md">
              <button type="submit" className="btn btn-primary">
                Create Job Posting
              </button>
              <button
                type="button"
                onClick={() => setShowCreateForm(false)}
                className="btn btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Job Listings */}
      <div className="space-y-md">
        {mockJobs.map((job) => (
          <div key={job.jobId} className="card">
            <div className="flex items-start justify-between mb-md">
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-primary mb-2">{job.title}</h3>
                <p className="text-text-secondary mb-md">{job.description}</p>
                
                <div className="mb-md">
                  <h4 className="font-medium text-primary mb-1">Required Skills</h4>
                  <div className="flex flex-wrap gap-1">
                    {job.requiredSkills.map((skill, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-accent/10 text-accent rounded text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-lg text-sm text-text-secondary">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>Posted {new Date(job.postedDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>{job.candidates} candidates matched</span>
                  </div>
                </div>
              </div>
              
              <div className="ml-md">
                <button className="btn btn-primary">
                  <Search className="h-4 w-4" />
                  Find Candidates
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default JobPostings;