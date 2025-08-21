import React, { useState } from 'react';
import { useTalent } from '../contexts/TalentContext';
import { ExternalLink, Mail, Star, Loader2 } from 'lucide-react';

const CandidateCard = ({ candidate, variant = 'default', jobDescription = '' }) => {
  const { generateOutreach } = useTalent();
  const [generatingMessage, setGeneratingMessage] = useState(false);
  const [outreachMessage, setOutreachMessage] = useState('');
  const [showOutreach, setShowOutreach] = useState(false);

  const handleGenerateOutreach = async () => {
    setGeneratingMessage(true);
    try {
      const message = await generateOutreach(jobDescription, candidate);
      setOutreachMessage(message);
      setShowOutreach(true);
    } catch (error) {
      console.error('Error generating outreach:', error);
    } finally {
      setGeneratingMessage(false);
    }
  };

  const isCompact = variant === 'compact';

  return (
    <div className={`card ${isCompact ? 'p-md' : 'p-lg'} animate-fade-in`}>
      <div className="flex items-start justify-between mb-md">
        <div>
          <h3 className={`font-semibold text-primary ${isCompact ? 'text-lg' : 'text-xl'}`}>
            {candidate.name}
          </h3>
          <p className="text-text-secondary">{candidate.experience}</p>
        </div>
        
        {candidate.score && (
          <div className="flex items-center gap-1 bg-accent/10 text-accent px-2 py-1 rounded-md">
            <Star className="h-4 w-4 fill-current" />
            <span className="font-medium">{candidate.score}%</span>
          </div>
        )}
      </div>

      <div className="mb-md">
        <h4 className="font-medium text-primary mb-2">Skills</h4>
        <div className="flex flex-wrap gap-2">
          {candidate.skills.map((skill, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-accent/10 text-accent rounded-sm text-sm"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2 mb-md">
        <Mail className="h-4 w-4 text-text-secondary" />
        <span className="text-text-secondary">{candidate.email}</span>
      </div>

      <div className="flex items-center gap-2">
        <a
          href={candidate.profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-secondary flex-1"
        >
          <ExternalLink className="h-4 w-4" />
          View Profile
        </a>
        
        <button
          onClick={handleGenerateOutreach}
          disabled={generatingMessage}
          className="btn btn-primary flex-1"
        >
          {generatingMessage ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            'Generate Outreach'
          )}
        </button>
      </div>

      {showOutreach && (
        <div className="mt-md p-md bg-gray-50 rounded-md">
          <h5 className="font-medium text-primary mb-2">Generated Message</h5>
          <p className="text-text-secondary text-sm mb-md">{outreachMessage}</p>
          <div className="flex gap-2">
            <button className="btn btn-primary btn-sm">Send Message</button>
            <button 
              onClick={() => setShowOutreach(false)}
              className="btn btn-secondary btn-sm"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CandidateCard;