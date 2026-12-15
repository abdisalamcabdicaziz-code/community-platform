import React from 'react';
import { Link } from 'react-router-dom';
import { Community } from '../data/mockCommunities';

interface CommunityCardProps {
  community: Community;
}

export const CommunityCard: React.FC<CommunityCardProps> = ({ community }) => {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full">
            {community.category}
          </span>
          <span className="text-xs text-slate-500">
            {community.memberCount.toLocaleString()} members
          </span>
        </div>

        <h3 className="text-lg font-bold text-slate-900 mb-1">
          {community.name}
        </h3>
        <p className="text-sm text-slate-600 line-clamp-2 mb-4">
          {community.description}
        </p>
      </div>

      <Link
        to={`/communities/${community.id}`}
        className="inline-flex items-center justify-center w-full px-4 py-2 text-sm font-medium text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors"
      >
        View Community
      </Link>
    </div>
  );
};
