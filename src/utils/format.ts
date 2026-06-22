export const calculatePace = (distanceKm: number, timeMin: number): string => {
  if (distanceKm === 0 || timeMin === 0) return "0:00";
  
  const paceDec = timeMin / distanceKm;
  const minutes = Math.floor(paceDec);
  const seconds = Math.round((paceDec - minutes) * 60);
  
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
};

export const formatDate = (timestamp: number): string => {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit'
  }).format(new Date(timestamp));
};
