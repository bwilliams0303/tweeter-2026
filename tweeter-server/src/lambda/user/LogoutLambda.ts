// AI-assisted: see AI-ATTRIBUTION.md
import { LogoutRequest, TweeterResponse } from "tweeter-shared";
import { UserService } from "../../model/service/UserService";
import { validateLogoutRequest } from "../RequestValidation";

export const handler = async (
  request: LogoutRequest
): Promise<TweeterResponse> => {
  validateLogoutRequest(request);

  const userService = new UserService();
  await userService.logout(request.token);

  return {
    success: true,
    message: null,
  };
};
