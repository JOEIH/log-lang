export const formatDate = (timestamp: string): string => {
  const date = new Date(timestamp);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}.${month}.${day}`;
};

// 유효기간 계산
export const calculateDDay = (expiresAt: string): string => {
  const today = new Date();
  const diff = new Date(expiresAt).getTime() - today.getTime();
  const dDay = Math.ceil(diff / (1000 * 60 * 60 * 24));
  return `D-${dDay}`;
};
