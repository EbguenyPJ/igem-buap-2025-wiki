import { useEffect, useState } from "react";
import { TeamMemberContributions } from "@/components/TeamMemberContributions";

// Types for the deliverables API response
interface DeliverablesResponse {
  uuid: string;
  shortUUID: string;
  type: string;
  teamID: number;
  competitionUUID: string;
  created: string;
  value: {
    external: ExternalContributor[];
    timeline: any;
    teamMembers: TeamMemberContribution[];
  };
  lastEditedBy: string;
  updated: string;
  status: string;
}

interface ExternalContributor {
  name: string;
  tasks: string[];
  specificTasks: string;
  institutionType: string;
  relationshipToTeam: string;
}

interface TeamMemberContribution {
  tasks: string[];
  specificTasks: string;
  teamRosterUUID: string;
}

// Legacy interface for compatibility with existing components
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

// Function to generate profile photo URL from UUID
const generateProfilePhotoUrl = (uuid: string): string => {
  return `https://static.igem.org/websites/accounts/profile/${uuid}/1741723047744`;
};

// Function to convert attribution data to team member format using roster data
const convertAttributionToTeamMemberWithRoster = (
  contribution: TeamMemberContribution, 
  rosterMember: any
): TeamMember => {
  return {
    uuid: contribution.teamRosterUUID,
    role: rosterMember?.role || 'student', // Use actual role from roster
    status: rosterMember?.status || 'accepted',
    member: {
      uuid: contribution.teamRosterUUID,
      username: rosterMember?.member?.username || '',
      user: {
        id: rosterMember?.member?.user?.id || 0,
        publicName: rosterMember?.member?.user?.publicName || 'Unknown Member',
        photoURL: rosterMember?.member?.user?.photoURL || generateProfilePhotoUrl(contribution.teamRosterUUID),
        institution: rosterMember?.member?.user?.institution || 'Benemérita Universidad Autónoma de Puebla',
        title: rosterMember?.member?.user?.title || 'Student',
        affiliation: rosterMember?.member?.user?.affiliation || 'student',
        country: rosterMember?.member?.user?.country || 'MEX',
        isOnSocialNetwork: rosterMember?.member?.user?.isOnSocialNetwork || null,
      },
    },
  };
};


// Function to sort team members by hierarchy
const sortTeamMembersByHierarchy = (members: TeamMember[]): TeamMember[] => {
  const roleOrder = {
    'primary-pi': 1,
    'secondary-pi': 2,
    'advisor': 3,
    'student-leader': 4,
    'student': 5
  };

  return members.sort((a, b) => {
    const aOrder = roleOrder[a.role as keyof typeof roleOrder] || 999;
    const bOrder = roleOrder[b.role as keyof typeof roleOrder] || 999;
    
    // If roles are the same, sort alphabetically by name
    if (aOrder === bOrder) {
      return a.member.user.publicName.localeCompare(b.member.user.publicName);
    }
    
    return aOrder - bOrder;
  });
};

export function Attributions() {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true; // Flag to prevent state updates if component unmounts
    
    const fetchTeamMembers = async () => {
      try {
        if (!isMounted) return; // Early return if component unmounted
        
        setLoading(true);
        setError(null);
        
        // Fetch both attribution form and roster data
        const attributionUrl = '/api/igem/v1/teams/5575/team-submissions/attribution-form';
        
        const rosterUrl = '/api/igem/v1/teams/5575/roster'
        
        // Fetch both APIs in parallel
        const [attributionResponse, rosterResponse] = await Promise.all([
          fetch(attributionUrl),
          fetch(rosterUrl)
        ]);
        
        if (!attributionResponse.ok || !rosterResponse.ok) {
          throw new Error(`HTTP error! Attribution: ${attributionResponse.status}, Roster: ${rosterResponse.status}`);
        }
        
        const [attributionData, rosterData]: [DeliverablesResponse[], any[]] = await Promise.all([
          attributionResponse.json(),
          rosterResponse.json()
        ]);
        
        if (isMounted) { // Only update state if component is still mounted
          // Debug: Log the data structures
          console.log("Deliverables API Response:", attributionData);
          console.log("Roster API Response:", rosterData);
          
          // The deliverables API returns an array with attribution form data
          // Check if attribution data has the expected structure
          if (!Array.isArray(attributionData) || !attributionData[0] || !attributionData[0].value || !attributionData[0].value.teamMembers) {
            throw new Error("Invalid deliverables API response structure");
          }
          
          // Create a map of roster members by UUID for quick lookup
          const rosterMap = new Map();
          rosterData.forEach((member: any) => {
            rosterMap.set(member.uuid, member);
          });
          
          // Get team members from the deliverables form (first item in array)
          const teamMemberContributions = attributionData[0].value.teamMembers;
          
          // Convert attribution data to team member format, enriched with roster data
          const convertedMembers: TeamMember[] = teamMemberContributions.map((contribution: TeamMemberContribution) => {
            const rosterMember = rosterMap.get(contribution.teamRosterUUID);
            return convertAttributionToTeamMemberWithRoster(contribution, rosterMember);
          });
          
          // Sort team members by hierarchy before setting state
          const sortedData = sortTeamMembersByHierarchy(convertedMembers);
          setTeamMembers(sortedData);
          console.log("Attributions loaded with", sortedData.length, "team members");
        }
      } catch (err) {
        if (isMounted) { // Only update state if component is still mounted
          console.error('Error fetching team members:', err);
          setError(err instanceof Error ? err.message : 'Failed to load team members');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchTeamMembers();
    
    // Cleanup function to prevent state updates if component unmounts
    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-700">Loading Team Members...</h2>
          <p className="text-gray-500 mt-2">Fetching data from iGEM API</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Error Loading Team Data</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (teamMembers.length === 0) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-700">No Team Members Found</h2>
          <p className="text-gray-500 mt-2">The team roster appears to be empty.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <TeamMemberContributions members={teamMembers} />
    </div>
  );
}