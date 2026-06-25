export const colors = {
  bg: '#0D0F14',
  surface: '#161A23',
  card: '#1E2330',
  border: '#2A3040',
  text: '#F0F2F8',
  muted: '#8890A4',
  accent: '#0C44FF',
  success: '#18C77B',
  warning: '#F5A623',
  error: '#FF4B4B',
};

export const chargeColor = (pct: number) => {
  if (pct < 20) return colors.error;
  if (pct <= 75) return colors.warning;
  return colors.success;
};
