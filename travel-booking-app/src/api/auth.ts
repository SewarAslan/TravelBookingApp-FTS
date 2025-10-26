import axios from "axios";
import { LoginRequest, LoginResponse } from "../models/Auth";

const BASE_URL = "https://hotel.foothilltech.net";

export const loginUser = async (
  credentials: LoginRequest
): Promise<LoginResponse> => {
  const response = await axios.post(
    `${BASE_URL}/api/auth/authenticate`,
    credentials
  );
  return response.data;
};
