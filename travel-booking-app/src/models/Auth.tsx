export interface LoginResponse {
  token: string;
  userType: "Admin" | "User";
}

export interface LoginRequest {
  username: string;
  password: string;
}
