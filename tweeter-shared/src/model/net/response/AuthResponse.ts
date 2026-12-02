// AI-assisted: see AI-ATTRIBUTION.md
import { AuthTokenDto } from "../../dto/AuthTokenDto";
import { UserDto } from "../../dto/UserDto";
import { TweeterResponse } from "./TweeterResponse";

export interface AuthResponse extends TweeterResponse {
  user: UserDto;
  authToken: AuthTokenDto;
}
