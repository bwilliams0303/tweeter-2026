// AI-assisted: see AI-ATTRIBUTION.md
import {
  CountResponse,
  FollowCountsResponse,
  IsFollowerRequest,
  IsFollowerResponse,
  PagedItemRequest,
  PagedItemResponse,
  User,
  UserDto,
  UserRequest,
} from "tweeter-shared";
import { ClientCommunicator } from "./ClientCommunicator";

export class ServerFacade {
  private SERVER_URL =
    "https://vs80ntkhp2.execute-api.us-east-1.amazonaws.com/prod";

  private clientCommunicator = new ClientCommunicator(this.SERVER_URL);

  public async getMoreFollowees(
    request: PagedItemRequest<UserDto>
  ): Promise<[User[], boolean]> {
    return this.getMoreUsers(request, "/followee/list", "No followees found");
  }

  public async getMoreFollowers(
    request: PagedItemRequest<UserDto>
  ): Promise<[User[], boolean]> {
    return this.getMoreUsers(request, "/follower/list", "No followers found");
  }

  public async getFolloweeCount(request: UserRequest): Promise<number> {
    return this.getCount(request, "/followee/count");
  }

  public async getFollowerCount(request: UserRequest): Promise<number> {
    return this.getCount(request, "/follower/count");
  }

  public async getIsFollowerStatus(
    request: IsFollowerRequest
  ): Promise<boolean> {
    const response = await this.clientCommunicator.doPost<
      IsFollowerRequest,
      IsFollowerResponse
    >(request, "/follow/status");

    if (!response.success) {
      throw new Error(response.message ?? undefined);
    }

    return response.isFollower;
  }

  public async follow(
    request: UserRequest
  ): Promise<[followerCount: number, followeeCount: number]> {
    return this.getFollowCounts(request, "/follow/create");
  }

  public async unfollow(
    request: UserRequest
  ): Promise<[followerCount: number, followeeCount: number]> {
    return this.getFollowCounts(request, "/follow/delete");
  }

  private async getMoreUsers(
    request: PagedItemRequest<UserDto>,
    endpoint: string,
    noItemsMessage: string
  ): Promise<[User[], boolean]> {
    const response = await this.clientCommunicator.doPost<
      PagedItemRequest<UserDto>,
      PagedItemResponse<UserDto>
    >(request, endpoint);

    if (!response.success) {
      throw new Error(response.message ?? undefined);
    }

    if (response.items === null) {
      throw new Error(noItemsMessage);
    }

    const users = response.items.map((userDto) => User.fromDto(userDto) as User);
    return [users, response.hasMore];
  }

  private async getCount(
    request: UserRequest,
    endpoint: string
  ): Promise<number> {
    const response = await this.clientCommunicator.doPost<
      UserRequest,
      CountResponse
    >(request, endpoint);

    if (!response.success) {
      throw new Error(response.message ?? undefined);
    }

    return response.count;
  }

  private async getFollowCounts(
    request: UserRequest,
    endpoint: string
  ): Promise<[followerCount: number, followeeCount: number]> {
    const response = await this.clientCommunicator.doPost<
      UserRequest,
      FollowCountsResponse
    >(request, endpoint);

    if (!response.success) {
      throw new Error(response.message ?? undefined);
    }

    return [response.followerCount, response.followeeCount];
  }
}
