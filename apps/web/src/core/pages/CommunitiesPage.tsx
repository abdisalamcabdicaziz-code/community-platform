import React, { useState, useMemo } from 'react';
import { MOCK_COMMUNITIES } from '../data/mockCommunities';
import { CommunityCard } from '../components/CommunityCard';

export const CommunitiesPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCommunities = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return MOCK_COMMUNITIES;

    return MOCK_COMMUNITIES.filter(
      (c) =>
        c.name.toLowerCase().includes(query) ||
        c.description.toLowerCase().includes(query) ||
        c.category.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Communities Directory</h1>
          <p className="text-sm text-slate-600">
            Discover and join communities across the platform.
          </p>
        </div>

        <form onSubmit={handleSearchSubmit} className="w-full sm:w-80">
          <label htmlFor="community-search" className="sr-only">
            Search communities
          </label>
          <input
            id="community-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, topic, or category..."
            className="w-full px-4 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          />
        </form>
      </div>

      {filteredCommunities.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCommunities.map((community) => (
            <CommunityCard key={community.id} community={community} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-xl border border-slate-200">
          <p className="text-slate-600">
            No communities matched “<span className="font-semibold">{searchQuery}</span>”.
          </p>
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="mt-3 text-sm text-indigo-600 hover:underline font-medium"
          >
            Clear search
          </button>
        </div>
      )}
    </div>
  );
};
