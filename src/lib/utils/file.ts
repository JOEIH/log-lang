export const getFileSize = (fileSize: number) => {
  if (fileSize === 0) return '0 MB';
  const mb = fileSize / (1024 * 1024);
  return `${mb.toFixed(2)} MB`;
};
