// AI-assisted: see AI-ATTRIBUTION.md
import { IsFollowerRequest, IsFollowerResponse } from "tweeter-shared";
import { FollowService } from "../../model/service/FollowService";
import { validateIsFollowerRequest } from "../RequestValidation";

export const handler = async (
  request: IsFollowerRequest
): Promise<IsFollowerResponse> => {
  validateIsFollowerRequest(request);

  const followService = new FollowService();
  const isFollower = await followService.getIsFollowerStatus(
    request.token,
    request.user,
    request.selectedUser
  );

  return {
    success: true,
    message: null,
    isFollower: isFollower,
  };
};
