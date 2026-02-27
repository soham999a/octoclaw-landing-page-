export interface WaitlistSuccessResponse {
  success: true;
  message: string;
}

export interface WaitlistErrorResponse {
  success: false;
  error: string;
}

export type WaitlistResponse = WaitlistSuccessResponse | WaitlistErrorResponse;
