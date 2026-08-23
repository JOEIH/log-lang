export class ErrorClass extends Error {
  code?: string;

  constructor(message: string, code?: string) {
    super(message);
    this.name = 'RpcError';
    this.code = code;
  }
}
