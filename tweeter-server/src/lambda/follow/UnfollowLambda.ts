// AI-assisted: see AI-ATTRIBUTION.md
import { FollowCountsResponse, UserRequest } from "tweeter-shared";
import { FollowService } from "../../model/service/FollowService";
import { validateUserRequest } from "../RequestValidation";

export const handler = async (
  request: UserRequest
): Promise<FollowCountsResponse> => {
  validateUserRequest(request);

  const followService = new FollowService();
  const [followerCount, followeeCount] = await followService.unfollow(
    request.token,
    request.user
  );

  return {
    success: true,
    message: null,
    followerCount: followerCount,
    followeeCount: followeeCount,
  };
};
