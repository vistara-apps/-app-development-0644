import React, { createContext, useContext, useState } from 'react';
import { generateEmbedding, findSimilarCandidates, generateOutreachMessage } from '../lib/openai';

const TalentContext = createContext();

export const useTalent = () => {
  const context = useContext(TalentContext);
  if (!context) {
    throw new Error('useTalent must be used within a TalentProvider');
  }
  return context;
};

export const TalentProvider = ({ children }) => {
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);

  // Mock candidate data with embeddings (in production, this would come from database)
  const mockCandidates = [
    {
      candidateId: '1',
      name: 'Sarah Chen',
      email: 'sarah.chen@email.com',
      skills: ['Solidity', 'Rust', 'Smart Contracts', 'DeFi', 'Web3'],
      experience: '5 years blockchain development',
      profileUrl: 'https://linkedin.com/in/sarahchen',
      skillsEmbedding: new Array(1536).fill(0).map(() => Math.random() - 0.5) // Mock embedding
    },
    {
      candidateId: '2',
      name: 'Marcus Rodriguez',
      email: 'marcus.r@email.com',
      skills: ['React', 'TypeScript', 'Node.js', 'GraphQL', 'AWS'],
      experience: '7 years full-stack development',
      profileUrl: 'https://linkedin.com/in/marcusrodriguez',
      skillsEmbedding: new Array(1536).fill(0).map(() => Math.random() - 0.5)
    },
    {
      candidateId: '3',
      name: 'Priya Patel',
      email: 'priya.patel@email.com',
      skills: ['Python', 'Machine Learning', 'TensorFlow', 'Data Science', 'MLOps'],
      experience: '6 years AI/ML engineering',
      profileUrl: 'https://linkedin.com/in/priyapatel',
      skillsEmbedding: new Array(1536).fill(0).map(() => Math.random() - 0.5)
    },
    {
      candidateId: '4',
      name: 'Alex Thompson',
      email: 'alex.thompson@email.com',
      skills: ['Go', 'Kubernetes', 'Docker', 'Microservices', 'DevOps'],
      experience: '8 years backend/infrastructure',
      profileUrl: 'https://linkedin.com/in/alexthompson',
      skillsEmbedding: new Array(1536).fill(0).map(() => Math.random() - 0.5)
    }
  ];

  const searchTalent = async (query) => {
    setLoading(true);
    try {
      // Generate embedding for search query
      const queryEmbedding = await generateEmbedding(query);
      
      // Find similar candidates
      const results = await findSimilarCandidates(queryEmbedding, mockCandidates);
      
      setSearchResults(results);
      return results;
    } catch (error) {
      console.error('Error searching talent:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const generateOutreach = async (jobDescription, candidate) => {
    try {
      const message = await generateOutreachMessage(jobDescription, candidate);
      return message;
    } catch (error) {
      console.error('Error generating outreach:', error);
      throw error;
    }
  };

  const value = {
    searchResults,
    loading,
    searchTalent,
    generateOutreach,
  };

  return (
    <TalentContext.Provider value={value}>
      {children}
    </TalentContext.Provider>
  );
};