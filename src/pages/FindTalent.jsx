import React, { useState } from 'react';
import { useTalent } from '../contexts/TalentContext';
import CandidateCard from '../components/CandidateCard';
import AIResponseBox from '../components/AIResponseBox';
import { Search, Loader2, Filter } from 'lucide-react';

const FindTalent = () => {
  const { searchResults, loading, searchTalent } = useTalent();
  const [query, setQuery] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    try {
      await searchTalent(query);
      setHasSearched(true);
    } catch (error) {
      console.error('Search failed:', error);
    }
  };

  const suggestedSearches = [
    'Solidity smart contract developer with Rust experience',
    'React Native developer with GraphQL and TypeScript',
    'Python ML engineer with MLOps and AWS experience',
    'Go backend developer with Kubernetes and microservices'
  ];

  return (
    <div className="space-y-lg">
      <div>
        <h1 className="text-3xl font-bold text-primary mb-2">Find Talent</h1>
        <p className="text-text-secondary">Search for candidates with specific technical skills</p>
      </div>

      {/* Search Form */}
      <div className="card">
        <form onSubmit={handleSearch}>
          <div className="flex gap-md">
            <div className="flex-1">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="input"
                placeholder="Describe the technical skills you're looking for (e.g., 'Solidity smart contract developer with DeFi experience')"
              />
            </div>
            <button
              type="submit"
              disabled={loading || !query.trim()}
              className="btn btn-primary"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Search className="h-4 w-4" />
              )}
              Search
            </button>
          </div>
        </form>

        {!hasSearched && (
          <div className="mt-md">
            <p className="text-sm text-text-secondary mb-2">Try these example searches:</p>
            <div className="flex flex-wrap gap-2">
              {suggestedSearches.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => setQuery(suggestion)}
                  className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded-full text-text-secondary transition-colors"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* AI Response */}
      {loading && (
        <AIResponseBox variant="searchResult" title="AI is analyzing your search...">
          <div className="flex items-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Processing skill embeddings and matching candidates...</span>
          </div>
        </AIResponseBox>
      )}

      {/* Search Results */}
      {hasSearched && !loading && (
        <>
          {searchResults.length > 0 ? (
            <>
              <AIResponseBox variant="searchResult" title="Search Complete">
                Found {searchResults.length} candidates matching your criteria. Results are ranked by AI-calculated skill similarity scores.
              </AIResponseBox>

              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-primary">
                  Search Results ({searchResults.length})
                </h2>
                <button className="btn btn-secondary">
                  <Filter className="h-4 w-4" />
                  Filters
                </button>
              </div>

              <div className="grid lg:grid-cols-2 gap-lg">
                {searchResults.map((candidate) => (
                  <CandidateCard
                    key={candidate.candidateId}
                    candidate={candidate}
                    jobDescription={query}
                    variant="detailed"
                  />
                ))}
              </div>
            </>
          ) : (
            <AIResponseBox variant="info" title="No matches found">
              Try adjusting your search criteria or using different technical terms. Our AI works best with specific skill combinations.
            </AIResponseBox>
          )}
        </>
      )}
    </div>
  );
};

export default FindTalent;