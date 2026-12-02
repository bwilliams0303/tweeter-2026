// AI-assisted: see AI-ATTRIBUTION.md
import { FakeData, Status, StatusDto } from "tweeter-shared";

export class StatusService {
  public async loadMoreStoryItems(
    token: string,
    userAlias: string,
    pageSize: number,
    lastItem: StatusDto | null
  ): Promise<[StatusDto[], boolean]> {
    return this.getPageOfStatusDtos(pageSize, lastItem);
  }

  public async loadMoreFeedItems(
    token: string,
    userAlias: string,
    pageSize: number,
    lastItem: StatusDto | null
  ): Promise<[StatusDto[], boolean]> {
    return this.getPageOfStatusDtos(pageSize, lastItem);
  }

  public async postStatus(token: string, newStatus: StatusDto): Promise<void> {}

  private getPageOfStatusDtos(
    pageSize: number,
    lastItem: StatusDto | null
  ): [StatusDto[], boolean] {
    const [statuses, hasMore] = FakeData.instance.getPageOfStatuses(
      Status.fromDto(lastItem),
      pageSize
    );
    const statusDtos = statuses.map((status) => status.dto);
    return [statusDtos, hasMore];
  }
}
