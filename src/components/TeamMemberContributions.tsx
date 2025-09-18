import React from 'react';

// Types for the iGEM API response
interface TeamMember {
  uuid: string;
  role: string;
  status: string;
  tasks?: string[];
  specificTasks?: string;
  member: {
    uuid: string;
    username: string;
    user: {
      id: number;
      publicName: string;
      photoURL: string | null;
      institution: string;
      title: string;
      affiliation: string | null;
      country: string;
      isOnSocialNetwork: string | null;
    };
  };
}

interface TeamMemberContributionsProps {
  members: TeamMember[];
}

// Role mapping to display names
const roleDisplayNames: Record<string, string> = {
  'primary-pi': 'PRIMARY PI',
  'secondary-pi': 'SECONDARY PI',
  'advisor': 'ADVISOR',
  'student-leader': 'STUDENT LEADER',
  'student': 'STUDENT',
};

// Function to capitalize and format task names
const formatTaskName = (task: string): string => {
  return task.split('-').map(word => 
    word.charAt(0).toUpperCase() + word.slice(1)
  ).join(' ');
};

const TeamMemberCard: React.FC<{ member: TeamMember }> = ({ member }) => {
  const { publicName, photoURL } = member.member.user;
  const roleDisplay = roleDisplayNames[member.role] || member.role.toUpperCase();
  
  // Use real data from API - no hardcoded fallbacks
  const tasks = member.tasks ? member.tasks.map(formatTaskName) : [];
  const specificTasks = member.specificTasks || '';

  return (
    <div className="bg-gray-50 rounded-lg p-6 shadow-sm border border-gray-200">
      {/* Header Section */}
      <div className="flex items-start gap-4 mb-4">
        <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center flex-shrink-0">
          {photoURL ? (
            <img 
              src={photoURL} 
              alt={publicName}
              className="w-full h-full rounded-full object-cover"
            />
          ) : (
            <div className="w-full h-full rounded-full bg-gray-400"></div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-bold text-gray-900 mb-1">{publicName}</h3>
          <p className="text-sm text-gray-600 font-medium">{roleDisplay}</p>
        </div>
      </div>

      {/* Tasks Section - Only show if tasks exist */}
      {tasks.length > 0 && (
        <div className="mb-4">
          <h4 className="text-sm font-bold text-gray-900 mb-2">Tasks:</h4>
          <p className="text-sm text-gray-700">{tasks.join(', ')}</p>
        </div>
      )}

      {/* Specific Tasks Section - Only show if specificTasks exist */}
      {specificTasks && (
        <div>
          <h4 className="text-sm font-bold text-gray-900 mb-2">Specific tasks:</h4>
          <p className="text-sm text-gray-700 leading-relaxed">{specificTasks}</p>
        </div>
      )}
    </div>
  );
};

export const TeamMemberContributions: React.FC<TeamMemberContributionsProps> = ({ members }) => {
  // Filter only accepted members
  const acceptedMembers = members.filter(member => member.status === 'accepted');

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center text-gray-900 mb-8">
        Team Member Contributions
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {acceptedMembers.map((member) => (
          <TeamMemberCard key={member.uuid} member={member} />
        ))}
      </div>
    </div>
  );
};

export default TeamMemberContributions;
