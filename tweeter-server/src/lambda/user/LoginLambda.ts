// AI-assisted: see AI-ATTRIBUTION.md
import { AuthResponse, LoginRequest } from "tweeter-shared";
import { UserService } from "../../model/service/UserService";
import { validateLoginRequest } from "../RequestValidation";

export const handler = async (request: LoginRequest): Promise<AuthResponse> => {
  validateLoginRequest(request);

  const userService = new UserService();
  const [user, authToken] = await userService.login(
    request.alias,
    request.password
  );

  return {
    success: true,
    message: null,
    user: user,
    authToken: authToken,
  };
};
