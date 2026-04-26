import type { Request, Response, NextFunction } from 'express';

export interface ApiError extends Error {
  statusCode?: number;
  code?: number;
}

export function errorHandler(
  err: ApiError,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  console.error('[Error]', err.message);

  const statusCode = err.statusCode || 500;
  const message = err.message || '服务器内部错误';
  const code = err.code || statusCode;

  res.status(statusCode).json({
    success: false,
    error: message,
    code,
  });
}

export function notFoundHandler(_req: Request, res: Response): void {
  res.status(404).json({
    success: false,
    error: '接口不存在',
    code: 404,
  });
}
