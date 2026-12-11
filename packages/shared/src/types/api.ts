/** 与后端 Result<T> 严格对齐的统一响应包装 */
export interface ApiResult<T> {
  code: number;
  message: string;
  data: T;
  traceId?: string;
}

export interface PageRequest {
  pageNo: number;
  pageSize: number;
}

export interface PageResult<T> {
  records: T[];
  total: number;
  pageNo: number;
  pageSize: number;
}

export const API_SUCCESS_CODE = 0;
export const API_UNAUTHORIZED_CODE = 40100;
