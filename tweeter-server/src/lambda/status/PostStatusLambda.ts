// AI-assisted: see AI-ATTRIBUTION.md
import { PostStatusRequest, TweeterResponse } from "tweeter-shared";
import { StatusService } from "../../model/service/StatusService";
import { validatePostStatusRequest } from "../RequestValidation";

export const handler = async (
  request: PostStatusRequest
): Promise<TweeterResponse> => {
  validatePostStatusRequest(request);

  const statusService = new StatusService();
  await statusService.postStatus(request.token, request.newStatus);

  return {
    success: true,
    message: null,
  };
};
