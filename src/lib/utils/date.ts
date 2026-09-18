import { FileItem } from '@/types/file';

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

export const getExpireSoon = (data: FileItem) => {
  const URGENT_DAY_MS = 3 * 24 * 60 * 60 * 1000; // 3일을 밀리초로 환산
  const now = new Date();
  const expiresAt = new Date(data.expiresAt ?? '');
  const diff = expiresAt.getTime() - now.getTime();

  return diff >= 0 && diff <= URGENT_DAY_MS;
};
