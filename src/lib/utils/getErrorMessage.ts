export function getTranslationErrorMessage(
  code?: string,
  meta?: Record<string, unknown>
) {
  switch (code) {
    case 'MONTHLY_LIMIT_EXCEEDED':
      return `이번 달 번역 한도(${meta?.limit}자)를 모두 사용했습니다.\n${meta?.used} / ${meta?.limit}자 사용\n사용량은 매월 1일에 초기화됩니다.`;
    case 'TOO_LONG':
      return `한 번에 ${meta?.limit}자까지 번역할 수 있습니다.`;
    case 'EMPTY':
      return '번역할 텍스트와 언어를 선택해 주세요.';
    case 'TRANSLATION_FAILED':
      return '번역에 실패했습니다. 잠시 후 다시 시도해 주세요.';
    default:
      return '번역 요청에 실패했습니다.';
  }
}
