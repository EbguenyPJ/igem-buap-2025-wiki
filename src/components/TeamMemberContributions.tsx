import React from 'react';

// Types for the iGEM API response
interface TeamMember {
  uuid: string;
  role: string;
  status: string;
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

// Task mapping based on roles
const getTasksByRole = (role: string): string[] => {
  switch (role) {
    case 'primary-pi':
      return ['Analysis', 'Conceptualization', 'Investigation', 'Background Research', 'Fundraising', 'Project Administration', 'Safety', 'Writing'];
    case 'secondary-pi':
      return ['Analysis', 'Conceptualization', 'Investigation', 'Fundraising', 'Project Administration'];
    case 'advisor':
      return ['Analysis', 'Conceptualization', 'Investigation', 'Fundraising', 'Project Administration'];
    case 'student-leader':
      return ['Analysis', 'Conceptualization', 'Investigation', 'Project Administration', 'Team Coordination'];
    case 'student':
      return ['Analysis', 'Investigation', 'Data Collection', 'Documentation'];
    default:
      return ['Analysis', 'Investigation'];
  }
};

// Specific tasks descriptions based on roles and member info
const getSpecificTasks = (member: TeamMember): string => {
  const { role, member: memberData } = member;
  const { publicName, title, institution } = memberData.user;
  
  switch (role) {
    case 'primary-pi':
      return `Dr. ${publicName} serves as the Principal Investigator, providing overall project leadership and coordination. Their responsibilities include overseeing the research direction, facilitating collaboration agreements, creating educational development opportunities, and conducting weekly reviews of team progress with feedback and milestone achievement.`;
    
    case 'secondary-pi':
      return `Dr. ${publicName} contributes as Secondary Principal Investigator, providing essential support in project management and research oversight. Their expertise in ${title.toLowerCase()} at ${institution} brings valuable perspective to experimental design and project administration.`;
    
    case 'advisor':
      return `${publicName} serves as an advisor, providing constructive feedback on experimental designs, helping with system selection for conceptualization, and offering vital expertise in laboratory activities. Their advice and contributions are crucial for project objectives and team effectiveness.`;
    
    case 'student-leader':
      return `${publicName} leads student initiatives and coordinates team activities. As a student leader, they facilitate communication between team members, organize project tasks, and ensure effective collaboration across different project areas.`;
    
    case 'student':
      return `${publicName} contributes as a student member, participating in data collection, analysis, and documentation. Their work supports the overall project objectives through hands-on involvement in research activities and project development.`;
    
    default:
      return `${publicName} contributes to the project through various research and development activities, supporting the team's overall objectives and goals.`;
  }
};

const TeamMemberCard: React.FC<{ member: TeamMember }> = ({ member }) => {
  const { publicName, photoURL } = member.member.user;
  const roleDisplay = roleDisplayNames[member.role] || member.role.toUpperCase();
  const tasks = getTasksByRole(member.role);
  const specificTasks = getSpecificTasks(member);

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
            <div className="w-full h-full rounded-full bg-gray-400 flex items-center justify-center">
              <span className="text-gray-600 text-lg font-semibold">
                {publicName.split(' ').map(n => n[0]).join('').slice(0, 2)}
              </span>
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-bold text-gray-900 mb-1">{publicName}</h3>
          <p className="text-sm text-gray-600 font-medium">{roleDisplay}</p>
        </div>
      </div>

      {/* Tasks Section */}
      <div className="mb-4">
        <h4 className="text-sm font-bold text-gray-900 mb-2">Tasks:</h4>
        <p className="text-sm text-gray-700">{tasks.join(', ')}</p>
      </div>

      {/* Specific Tasks Section */}
      <div>
        <h4 className="text-sm font-bold text-gray-900 mb-2">Specific tasks:</h4>
        <p className="text-sm text-gray-700 leading-relaxed">{specificTasks}</p>
      </div>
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
