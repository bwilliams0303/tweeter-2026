// AI-assisted: see AI-ATTRIBUTION.md
import { AuthToken, PagedItemRequest, Status, StatusDto } from "tweeter-shared";
import { ServerFacade } from "../../network/ServerFacade";
import { Service } from "./Service";

export class StatusService implements Service {
  private serverFacade = new ServerFacade();

  public async loadMoreFeedItems(
    authToken: AuthToken,
    userAlias: string,
    pageSize: number,
    lastItem: Status | null
  ): Promise<[Status[], boolean]> {
    return this.serverFacade.getMoreFeedItems(
      this.createPagedStatusRequest(authToken, userAlias, pageSize, lastItem)
    );
  }

  public async loadMoreStoryItems(
    authToken: AuthToken,
    userAlias: string,
    pageSize: number,
    lastItem: Status | null
  ): Promise<[Status[], boolean]> {
    return this.serverFacade.getMoreStoryItems(
      this.createPagedStatusRequest(authToken, userAlias, pageSize, lastItem)
    );
  }

  private createPagedStatusRequest(
    authToken: AuthToken,
    userAlias: string,
    pageSize: number,
    lastItem: Status | null
  ): PagedItemRequest<StatusDto> {
    return {
      token: authToken.token,
      userAlias: userAlias,
      pageSize: pageSize,
      lastItem: lastItem === null ? null : lastItem.dto,
    };
  }

  public async postStatus(
    authToken: AuthToken,
    newStatus: Status
  ): Promise<void> {
    return this.serverFacade.postStatus({
      token: authToken.token,
      newStatus: newStatus.dto,
    });
  }
}
