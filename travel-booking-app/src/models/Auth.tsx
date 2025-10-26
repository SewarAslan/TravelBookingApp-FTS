export interface LoginResponse {
  token: string;
  userType: "Admin" | "User";
}

export interface LoginRequest {
  userName: string;
  password: string;
}
