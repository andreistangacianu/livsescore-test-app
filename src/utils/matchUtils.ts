export const calculateProgress = (liveStatus: string | null): number | undefined => {
  if (!liveStatus) return undefined;
  const minuteMatch = liveStatus.match(/^(\d+)'?$/);
  if (!minuteMatch) return undefined;
  const minutes = parseInt(minuteMatch[1], 10);
  return Math.min((minutes / 90) * 100, 100);
};
