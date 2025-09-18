import React from 'react';

interface ExternalContributor {
  name: string;
  tasks: string[];
  specificTasks: string;
  institutionType: string;
  relationshipToTeam: string;
}

interface ExternalContributionsProps {
  contributors: ExternalContributor[];
}

// Function to capitalize and format task names
const formatTaskName = (task: string): string => {
  return task.split('-').map(word => 
    word.charAt(0).toUpperCase() + word.slice(1)
  ).join(' ');
};

// Function to get display name for relationship type
const getRelationshipDisplay = (relationship: string): string => {
  const displayNames: Record<string, string> = {
    'external-advisor': 'EXTERNAL ADVISOR',
    'sponsor': 'SPONSOR',
    'collaborator': 'COLLABORATOR',
    'other': 'OTHER'
  };
  return displayNames[relationship] || relationship.toUpperCase();
};


const ExternalContributorCard: React.FC<{ contributor: ExternalContributor }> = ({ contributor }) => {
  const { name, tasks, specificTasks, relationshipToTeam } = contributor;
  const formattedTasks = tasks.map(formatTaskName);
  const relationshipDisplay = getRelationshipDisplay(relationshipToTeam);

  return (
    <div className="bg-gray-50 rounded-lg p-6 shadow-sm border border-gray-200">
      {/* Header Section */}
      <div className="mb-4">
        <h3 className="text-lg font-bold text-gray-900 mb-1">{name}</h3>
        <p className="text-sm text-gray-600 font-medium">{relationshipDisplay}</p>
      </div>

      {/* Tasks Section - Same format as TeamMemberCard */}
      {formattedTasks.length > 0 && (
        <div className="mb-4">
          <h4 className="text-sm font-bold text-gray-900 mb-2">Tasks:</h4>
          <p className="text-sm text-gray-700">{formattedTasks.join(', ')}</p>
        </div>
      )}

      {/* Specific Tasks Section - Same format as TeamMemberCard */}
      {specificTasks && (
        <div>
          <h4 className="text-sm font-bold text-gray-900 mb-2">Specific tasks:</h4>
          <p className="text-sm text-gray-700 leading-relaxed">{specificTasks}</p>
        </div>
      )}
    </div>
  );
};

export const ExternalContributions: React.FC<ExternalContributionsProps> = ({ contributors }) => {
  if (contributors.length === 0) {
    return null;
  }

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">
        External Contributions
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {contributors.map((contributor, index) => (
          <ExternalContributorCard key={index} contributor={contributor} />
        ))}
      </div>
    </div>
  );
};

export default ExternalContributions;
