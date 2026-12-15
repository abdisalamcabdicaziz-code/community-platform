import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { MOCK_COMMUNITIES } from '../data/mockCommunities';

export const CommunityPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const community = MOCK_COMMUNITIES.find((c) => c.id === id);

  if (!community) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-4">
        <h2 className="text-xl font-bold text-slate-900">Community Not Found</h2>
        <p className="text-sm text-slate-600">
          We couldn't find a community with the ID “{id}”.
        </p>
        <Link
          to="/communities"
          className="inline-block px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700"
        >
          Back to Directory
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link
        to="/communities"
        className="inline-flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-800"
      >
        ← Back to Communities
      </Link>

      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-6 mb-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full">
              {community.category}
            </span>
            <h1 className="text-3xl font-bold text-slate-900 mt-2">
              {community.name}
            </h1>
          </div>

          <div className="text-right">
            <p className="text-2xl font-bold text-slate-900">
              {community.memberCount.toLocaleString()}
            </p>
            <p className="text-xs text-slate-500 uppercase tracking-wide">Members</p>
          </div>
        </div>

        <p className="text-slate-700 leading-relaxed">{community.description}</p>
      </div>
    </div>
  );
};
