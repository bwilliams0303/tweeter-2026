// AI-assisted: see AI-ATTRIBUTION.md
import { GetUserRequest, GetUserResponse } from "tweeter-shared";
import { UserService } from "../../model/service/UserService";
import { validateGetUserRequest } from "../RequestValidation";

export const handler = async (
  request: GetUserRequest
): Promise<GetUserResponse> => {
  validateGetUserRequest(request);

  const userService = new UserService();
  const user = await userService.getUser(request.token, request.alias);

  return {
    success: true,
    message: null,
    user: user,
  };
};
