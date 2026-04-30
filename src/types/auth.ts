// Requests
export interface RegisterRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LogoutRequest {
  refreshToken: string;
}

// Responses
export interface RegisterResponse {
  responseMessage: string;
}

export interface LoginResponse {
  responseMessage: string;
  accessToken: string;
}

export interface RefreshTokenResponse {
  accessToken: string;
  refreshToken: string;
  accessTokenExpiration: string;
}

export interface LogoutResponse {
  message: string;
}
