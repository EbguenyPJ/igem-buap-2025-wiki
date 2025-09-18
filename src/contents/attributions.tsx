import { useEffect, useState } from "react";
import { TeamMemberContributions } from "@/components/TeamMemberContributions";

// Types for the API response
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
        
        // Use proxy in development, direct API in production
        const apiUrl = import.meta.env.DEV 
          ? '/api/igem/v1/teams/5575/roster'
          : 'https://api.igem.org/v1/teams/5575/roster';
        
        const response = await fetch(apiUrl);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data: TeamMember[] = await response.json();
        
        if (isMounted) { // Only update state if component is still mounted
          setTeamMembers(data);
          console.log("Attributions loaded with", data.length, "team members");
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