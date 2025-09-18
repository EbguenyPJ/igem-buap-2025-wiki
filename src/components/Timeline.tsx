import React from 'react';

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

interface TimelineProps {
  timeline: TimelineData;
}

// Function to format date to readable format
const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  
  const month = months[date.getMonth()];
  const day = date.getDate();
  const year = date.getFullYear();
  
  // Add ordinal suffix to day
  const getOrdinalSuffix = (day: number): string => {
    if (day > 3 && day < 21) return 'th';
    switch (day % 10) {
      case 1: return 'st';
      case 2: return 'nd';
      case 3: return 'rd';
      default: return 'th';
    }
  };
  
  return `${year} ${month} ${day}${getOrdinalSuffix(day)}`;
};

// Function to get display name for timeline activities
const getActivityDisplayName = (key: string): string => {
  const displayNames: Record<string, string> = {
    'wiki': 'Building the Team Wiki',
    'dryLab': 'Dry Laboratory Activities',
    'wetLab': 'Wet Laboratory Activities',
    'recruit': 'Recruit Team Members',
    'development': 'Development of Project Plan'
  };
  return displayNames[key] || key;
};

const TimelineItemCard: React.FC<{ activityKey: string; item: TimelineItem }> = ({ activityKey, item }) => {
  const activityName = getActivityDisplayName(activityKey);
  const startDate = formatDate(item.start);
  const endDate = formatDate(item.end);
  
  return (
    <div className="bg-gray-50 rounded-lg p-6 shadow-sm border border-gray-200">
      <h3 className="text-lg font-bold text-gray-900 mb-4">{activityName}</h3>
      
      <div className="space-y-3">
        <div className="flex justify-between">
          <span className="text-sm font-bold text-gray-900">Start:</span>
          <span className="text-sm text-gray-700">{startDate}</span>
        </div>
        
        <div className="flex justify-between">
          <span className="text-sm font-bold text-gray-900">End:</span>
          <span className="text-sm text-gray-700">{endDate}</span>
        </div>
        
        <div className="flex justify-between">
          <span className="text-sm font-bold text-gray-900">Calendar Duration:</span>
          <span className="text-sm text-gray-700">{item.total} weeks</span>
        </div>
        
        <div className="flex justify-between">
          <span className="text-sm font-bold text-gray-900">Actual Time Worked:</span>
          <span className="text-sm text-gray-700">{item.actualTotal} weeks</span>
        </div>
      </div>
    </div>
  );
};

export const Timeline: React.FC<TimelineProps> = ({ timeline }) => {
  if (!timeline) {
    return null;
  }

  // Order activities as shown in the user's example
  const orderedActivities = ['wiki', 'dryLab', 'wetLab', 'recruit', 'development'];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">
        Timeline
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {orderedActivities.map((activityKey) => {
          const item = timeline[activityKey as keyof TimelineData];
          if (!item) return null;
          
          return (
            <TimelineItemCard 
              key={activityKey} 
              activityKey={activityKey} 
              item={item} 
            />
          );
        })}
      </div>
    </div>
  );
};

export default Timeline;
