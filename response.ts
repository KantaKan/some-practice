export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
  errorCode?: string;
}

type PaginationReponse<T> = ApiResponse<PaginationReponse<T>>;
