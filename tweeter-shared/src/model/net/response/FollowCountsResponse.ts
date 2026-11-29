// AI-assisted: see AI-ATTRIBUTION.md
import { TweeterResponse } from "./TweeterResponse";

export interface FollowCountsResponse extends TweeterResponse {
  followerCount: number;
  followeeCount: number;
}
