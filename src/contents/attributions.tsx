import { useEffect, useState } from "react";
import { TeamMemberContributions } from "@/components/TeamMemberContributions";
import { ExternalContributions } from "@/components/ExternalContributions";
import { Timeline } from "@/components/Timeline";

// Types for the attribution API response (new structure)
interface AttributionResponse {
  uuid: string;
  shortUUID: string;
  type: string;
  teamID: number;
  competitionUUID: string;
  created: string;
  value: {
    external: ExternalContributor[];
    timeline: TimelineData;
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

interface TimelineItem {
  end: string;
  start: string;
  total: number;
  actualTotal: number;
}

interface TimelineData {
  wiki: TimelineItem;
  dryLab: TimelineItem;
  wetLab: TimelineItem;
  recruit: TimelineItem;
  development: TimelineItem;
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
        photoURL: rosterMember?.member?.user?.photoURL || null,
        institution: rosterMember?.member?.user?.institution || 'Benemérita Universidad Autónoma de Puebla',
        title: rosterMember?.member?.user?.title || 'Student',
        affiliation: rosterMember?.member?.user?.affiliation || 'student',
        country: rosterMember?.member?.user?.country || 'MEX',
        isOnSocialNetwork: rosterMember?.member?.user?.isOnSocialNetwork || null,
      },
    },
    // Add tasks and specific tasks from attribution
    tasks: contribution.tasks,
    specificTasks: contribution.specificTasks,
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
  const [externalContributors, setExternalContributors] = useState<ExternalContributor[]>([]);
  const [timeline, setTimeline] = useState<TimelineData | null>(null);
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
        // Try direct API first, fallback to proxy if CORS fails
        const isDevelopment = import.meta.env.DEV;
        
        let attributionUrl: string;
        let rosterUrl: string;
        
        if (isDevelopment) {
          // Development: use Vite proxy
          attributionUrl = '/api/igem/v1/teams/5575/team-submissions/attribution-form';
          rosterUrl = '/api/igem/v1/teams/5575/roster';
        } else {
          // Production: use allorigins.win proxy to avoid CORS issues
          const baseApiUrl = 'https://api.igem.org';
          attributionUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(baseApiUrl + '/v1/teams/5575/team-submissions/attribution-form')}`;
          rosterUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(baseApiUrl + '/v1/teams/5575/roster')}`;
        }

        // Fetch both APIs in parallel
        const [attributionResponse, rosterResponse] = await Promise.all([
          fetch(attributionUrl),
          fetch(rosterUrl)
        ]);
        
        if (!attributionResponse.ok || !rosterResponse.ok) {
          throw new Error(`HTTP error! Attribution: ${attributionResponse.status}, Roster: ${rosterResponse.status}`);
        }
        
        // Parse responses differently based on environment
        let attributionData: AttributionResponse[];
        let rosterData: any[];
        
        if (isDevelopment) {
          // Development: direct JSON parsing
          [attributionData, rosterData] = await Promise.all([
            attributionResponse.json(),
            rosterResponse.json()
          ]);
        } else {
          // Production: parse allorigins.win response format
          const [attributionWrapper, rosterWrapper] = await Promise.all([
            attributionResponse.json(),
            rosterResponse.json()
          ]);
          
          // allorigins.win returns { contents: "actual_json_string" }
          attributionData = JSON.parse(attributionWrapper.contents);
          rosterData = JSON.parse(rosterWrapper.contents);
        }
        
        if (isMounted) { // Only update state if component is still mounted
          
          // The attribution API returns an array with a single object
          // Check if attribution data has the expected structure
          if (!attributionData || !Array.isArray(attributionData) || attributionData.length === 0) {
            throw new Error("Invalid attribution API response structure - expected array");
          }
          
          const attributionForm = attributionData[0]; // Get the first (and only) object
          if (!attributionForm || !attributionForm.value || !attributionForm.value.teamMembers) {
            throw new Error("Invalid attribution form structure");
          }
          
          // Create a map of roster members by UUID for quick lookup
          const rosterMap = new Map();
          rosterData.forEach((member: any) => {
            rosterMap.set(member.uuid, member);
          });
          
          // Get team members from the attribution form
          const teamMemberContributions = attributionForm.value.teamMembers;
          
          // Get external contributors from the attribution form
          const externalContributions = attributionForm.value.external || [];
          
          // Get timeline data from the attribution form
          const timelineData = attributionForm.value.timeline;
          
          // First, create members from attribution data (those with specific contributions)
          const attributionMembers: TeamMember[] = teamMemberContributions.map((contribution: TeamMemberContribution) => {
            const rosterMember = rosterMap.get(contribution.teamRosterUUID);
            return convertAttributionToTeamMemberWithRoster(contribution, rosterMember);
          });
          
          // Filter out Unknown Members - only show members with real names
          const convertedMembers = attributionMembers.filter(member => 
            member.member.user.publicName !== 'Unknown Member'
          );
          
          // Log warning if some roster members don't have attribution data
          const attributionUUIDs = new Set(teamMemberContributions.map(c => c.teamRosterUUID));
          const missingMembers = rosterData.filter((rosterMember: any) => !attributionUUIDs.has(rosterMember.uuid));
          
          if (missingMembers.length > 0) {
            console.warn(`Warning: ${missingMembers.length} roster members don't have attribution data:`, 
              missingMembers.map(m => m.member.user.publicName));
          }
          
          // Sort team members by hierarchy before setting state
          const sortedData = sortTeamMembersByHierarchy(convertedMembers);
          setTeamMembers(sortedData);
          setExternalContributors(externalContributions);
          setTimeline(timelineData);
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
      <ExternalContributions contributors={externalContributors} />
      {timeline && <Timeline timeline={timeline} />}
    </div>
  );
}