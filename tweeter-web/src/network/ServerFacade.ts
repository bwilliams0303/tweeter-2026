// AI-assisted: see AI-ATTRIBUTION.md
import {
  AuthResponse,
  AuthToken,
  CountResponse,
  FollowCountsResponse,
  GetUserRequest,
  GetUserResponse,
  IsFollowerRequest,
  IsFollowerResponse,
  LoginRequest,
  LogoutRequest,
  PagedItemRequest,
  PagedItemResponse,
  PostStatusRequest,
  RegisterRequest,
  Status,
  StatusDto,
  TweeterRequest,
  TweeterResponse,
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
    return this.getMoreItems(
      request,
      "/followee/list",
      "No followees found",
      this.userFromDto
    );
  }

  public async getMoreFollowers(
    request: PagedItemRequest<UserDto>
  ): Promise<[User[], boolean]> {
    return this.getMoreItems(
      request,
      "/follower/list",
      "No followers found",
      this.userFromDto
    );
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
    const response = await this.postAndCheckSuccess<
      IsFollowerRequest,
      IsFollowerResponse
    >(request, "/follow/status");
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

  public async getMoreStoryItems(
    request: PagedItemRequest<StatusDto>
  ): Promise<[Status[], boolean]> {
    return this.getMoreItems(
      request,
      "/status/story",
      "No story items found",
      this.statusFromDto
    );
  }

  public async getMoreFeedItems(
    request: PagedItemRequest<StatusDto>
  ): Promise<[Status[], boolean]> {
    return this.getMoreItems(
      request,
      "/status/feed",
      "No feed items found",
      this.statusFromDto
    );
  }

  public async postStatus(request: PostStatusRequest): Promise<void> {
    await this.postAndCheckSuccess<PostStatusRequest, TweeterResponse>(
      request,
      "/status/post"
    );
  }

  public async getUser(request: GetUserRequest): Promise<User | null> {
    const response = await this.postAndCheckSuccess<
      GetUserRequest,
      GetUserResponse
    >(request, "/user/get");
    return User.fromDto(response.user);
  }

  public async login(request: LoginRequest): Promise<[User, AuthToken]> {
    return this.authenticate(request, "/user/login");
  }

  public async register(request: RegisterRequest): Promise<[User, AuthToken]> {
    return this.authenticate(request, "/user/register");
  }

  public async logout(request: LogoutRequest): Promise<void> {
    await this.postAndCheckSuccess<LogoutRequest, TweeterResponse>(
      request,
      "/user/logout"
    );
  }

  private async getMoreItems<ItemDto, Item>(
    request: PagedItemRequest<ItemDto>,
    endpoint: string,
    noItemsMessage: string,
    convertFromDto: (itemDto: ItemDto) => Item
  ): Promise<[Item[], boolean]> {
    const response = await this.postAndCheckSuccess<
      PagedItemRequest<ItemDto>,
      PagedItemResponse<ItemDto>
    >(request, endpoint);

    if (response.items === null) {
      throw new Error(noItemsMessage);
    }

    const items = response.items.map(convertFromDto);
    return [items, response.hasMore];
  }

  private userFromDto(userDto: UserDto): User {
    return User.fromDto(userDto) as User;
  }

  private statusFromDto(statusDto: StatusDto): Status {
    return Status.fromDto(statusDto) as Status;
  }

  private async authenticate<REQ extends TweeterRequest>(
    request: REQ,
    endpoint: string
  ): Promise<[User, AuthToken]> {
    const response = await this.postAndCheckSuccess<REQ, AuthResponse>(
      request,
      endpoint
    );
    return [
      this.userFromDto(response.user),
      AuthToken.fromDto(response.authToken) as AuthToken,
    ];
  }

  private async getCount(
    request: UserRequest,
    endpoint: string
  ): Promise<number> {
    const response = await this.postAndCheckSuccess<
      UserRequest,
      CountResponse
    >(request, endpoint);
    return response.count;
  }

  private async getFollowCounts(
    request: UserRequest,
    endpoint: string
  ): Promise<[followerCount: number, followeeCount: number]> {
    const response = await this.postAndCheckSuccess<
      UserRequest,
      FollowCountsResponse
    >(request, endpoint);
    return [response.followerCount, response.followeeCount];
  }

  private async postAndCheckSuccess<
    REQ extends TweeterRequest,
    RES extends TweeterResponse
  >(request: REQ, endpoint: string): Promise<RES> {
    const response = await this.clientCommunicator.doPost<REQ, RES>(
      request,
      endpoint
    );

    if (!response.success) {
      throw new Error(response.message ?? undefined);
    }

    return response;
  }
}
