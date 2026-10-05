export class ErrorClass extends Error {
  code?: string;

  constructor(message: string, code?: string) {
    super(message);
    this.name = 'RpcError';
    this.code = code;
  }
}

// 클라이언트 에러 코드
export const API_ERROR_CODES = [
  'FORBIDDEN',
  'UNAUTHORIZED',
  'INVALID_REQUEST',
  'EMPTY_VALUE',
  'TOO_LONG',
  'MONTHLY_LIMIT_EXCEEDED',
  'TRANSLATION_FAILED',
  'INTERNAL_ERROR'
] as const;

export type ApiErrorCode = (typeof API_ERROR_CODES)[number];

type ApiErrorOptions = {
  code: ApiErrorCode | 'UNKNOWN';
  status: number;
  meta?: Record<string, unknown>;
};

export class ApiError extends Error {
  code: ApiErrorCode | 'UNKNOWN';
  status: number;
  meta: Record<string, unknown>;

  constructor(message: string, { code, status, meta = {} }: ApiErrorOptions) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
    this.status = status;
    this.meta = meta;
  }
}
