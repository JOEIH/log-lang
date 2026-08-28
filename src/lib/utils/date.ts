export const formatDate = (timestamp: string): string => {
  return new Date(timestamp).toLocaleDateString('ko-KR');
};

// 유효기간 계산
export const calculateDDay = (expiresAt: string): string => {
  const today = new Date();
  const diff = new Date(expiresAt).getTime() - today.getTime();
  const dDay = Math.ceil(diff / (1000 * 60 * 60 * 24));
  return `D-${dDay}`;
};
