// AI-assisted: see AI-ATTRIBUTION.md
import { CountResponse, UserRequest } from "tweeter-shared";
import { FollowService } from "../../model/service/FollowService";
import { validateUserRequest } from "../RequestValidation";

export const handler = async (request: UserRequest): Promise<CountResponse> => {
  validateUserRequest(request);

  const followService = new FollowService();
  const count = await followService.getFollowerCount(
    request.token,
    request.user
  );

  return {
    success: true,
    message: null,
    count: count,
  };
};
