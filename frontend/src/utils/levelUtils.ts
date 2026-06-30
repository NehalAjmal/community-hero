export const getLevel = (points: number) => {
  if (points < 50) return { level: 1, title: 'Novice Reporter' };
  if (points < 150) return { level: 2, title: 'Neighborhood Watch' };
  if (points < 300) return { level: 3, title: 'Civic Guardian' };
  if (points < 600) return { level: 4, title: 'Community Hero' };
  return { level: 5, title: 'City Legend' };
};

export const getPointsToNextLevel = (points: number) => {
  if (points < 50) return 50 - points;
  if (points < 150) return 150 - points;
  if (points < 300) return 300 - points;
  if (points < 600) return 600 - points;
  return 0; // Max level
};

export const getProgressPercent = (points: number) => {
  let prevThreshold = 0;
  let nextThreshold = 50;
  if (points >= 50 && points < 150) { prevThreshold = 50; nextThreshold = 150; }
  else if (points >= 150 && points < 300) { prevThreshold = 150; nextThreshold = 300; }
  else if (points >= 300 && points < 600) { prevThreshold = 300; nextThreshold = 600; }
  else if (points >= 600) return 100;
  
  return ((points - prevThreshold) / (nextThreshold - prevThreshold)) * 100;
};
