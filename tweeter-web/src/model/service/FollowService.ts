import {
  AuthToken,
  FakeData,
  PagedItemRequest,
  User,
  UserDto,
  UserRequest,
} from "tweeter-shared";
import { ServerFacade } from "../../network/ServerFacade";
import { Service } from "./Service";

export class FollowService implements Service {
  private serverFacade = new ServerFacade();

  public async loadMoreFollowees(
    authToken: AuthToken,
    userAlias: string,
    pageSize: number,
    lastItem: User | null
  ): Promise<[User[], boolean]> {
    return this.serverFacade.getMoreFollowees(
      this.createPagedUserRequest(authToken, userAlias, pageSize, lastItem)
    );
  }

  public async loadMoreFollowers(
    authToken: AuthToken,
    userAlias: string,
    pageSize: number,
    lastItem: User | null
  ): Promise<[User[], boolean]> {
    return this.serverFacade.getMoreFollowers(
      this.createPagedUserRequest(authToken, userAlias, pageSize, lastItem)
    );
  }

  private createPagedUserRequest(
    authToken: AuthToken,
    userAlias: string,
    pageSize: number,
    lastItem: User | null
  ): PagedItemRequest<UserDto> {
    return {
      token: authToken.token,
      userAlias: userAlias,
      pageSize: pageSize,
      lastItem: lastItem === null ? null : lastItem.dto,
    };
  }

  public async getIsFollowerStatus(
    authToken: AuthToken,
    user: User,
    selectedUser: User
  ): Promise<boolean> {
    return FakeData.instance.isFollower();
  }

  public async getFolloweeCount(
    authToken: AuthToken,
    user: User
  ): Promise<number> {
    return this.serverFacade.getFolloweeCount(
      this.createUserRequest(authToken, user)
    );
  }

  public async getFollowerCount(
    authToken: AuthToken,
    user: User
  ): Promise<number> {
    return this.serverFacade.getFollowerCount(
      this.createUserRequest(authToken, user)
    );
  }

  private createUserRequest(authToken: AuthToken, user: User): UserRequest {
    return {
      token: authToken.token,
      user: user.dto,
    };
  }

  public async follow(
    authToken: AuthToken,
    userToFollow: User
  ): Promise<[followerCount: number, followeeCount: number]> {
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const followerCount = await this.getFollowerCount(authToken, userToFollow);
    const followeeCount = await this.getFolloweeCount(authToken, userToFollow);

    return [followerCount, followeeCount];
  }

  public async unfollow(
    authToken: AuthToken,
    userToUnfollow: User
  ): Promise<[followerCount: number, followeeCount: number]> {
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const followerCount = await this.getFollowerCount(
      authToken,
      userToUnfollow
    );
    const followeeCount = await this.getFolloweeCount(
      authToken,
      userToUnfollow
    );

    return [followerCount, followeeCount];
  }
}
