import axios from "axios";
import { LoginRequest, LoginResponse } from "../models/Auth";

const API_URL =
  "https://app-hotel-reservation-webapi-uae-dev-001.azurewebsites.net";

export const login = async (
  credentials: LoginRequest
): Promise<LoginResponse> => {
  const response = await axios.post(`${API_URL}/auth/login`, credentials);
  return response.data;
};
