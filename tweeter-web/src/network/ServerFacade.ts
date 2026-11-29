// AI-assisted: see AI-ATTRIBUTION.md
import {
  PagedItemRequest,
  PagedItemResponse,
  User,
  UserDto,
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
}
