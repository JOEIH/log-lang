export const formatDate = (timestamp: string): string => {
  const date = new Date(timestamp);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}.${month}.${day}`;
};

const startOfDay = (d: Date) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();

export const isFileExpired = (expiresAt: string | null, now = Date.now()) =>
  !expiresAt || new Date(expiresAt).getTime() <= now;

// 유효기간 계산
export const calculateDDay = (
  expiresAt: string | null
): { isExpired: boolean; label: string; dDay: number | null } => {
  if (!expiresAt) return { isExpired: true, label: '만료됨', dDay: null };

  const now = new Date();

  // 시간으로 만료 여부 판단
  if (isFileExpired(expiresAt)) {
    return { isExpired: true, label: '만료됨', dDay: null };
  }

  // 날짜 기준으로 D-day 계산
  const dDay = Math.round(
    (startOfDay(new Date(expiresAt)) - startOfDay(now)) / (24 * 60 * 60 * 1000)
  );
  return { isExpired: false, label: dDay === 0 ? 'D-Day' : `D-${dDay}`, dDay };
};

export const getExpireSoon = (expireDate: string) => {
  const URGENT_DAY_MS = 3 * 24 * 60 * 60 * 1000; // 3일을 밀리초로 환산
  const now = new Date();
  const expiresAt = new Date(expireDate ?? '');
  const diff = expiresAt.getTime() - now.getTime();

  return diff >= 0 && diff <= URGENT_DAY_MS;
};

// 요일로 변환
export const getDayString = (date: string) => {
  const days = ['일', '월', '화', '수', '목', '금', '토'];
  const dateString = new Date(date);
  const dayOfWeek = days[dateString.getDay()];

  return `${dayOfWeek}요일`;
};
