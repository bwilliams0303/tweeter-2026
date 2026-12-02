// AI-assisted: see AI-ATTRIBUTION.md
import "isomorphic-fetch";
import { AuthToken, Status, User } from "tweeter-shared";
import { StatusService } from "../../../src/model/service/StatusService";

describe("StatusService", () => {
  const statusService = new StatusService();
  const authToken = new AuthToken("fake-token", 1700000000000);

  it("loads a page of story items and whether there are more", async () => {
    const [statuses, hasMore] = await statusService.loadMoreStoryItems(
      authToken,
      "@allen",
      10,
      null
    );

    expect(statuses.length).toBeGreaterThan(0);
    expect(statuses.length).toBeLessThanOrEqual(10);
    statuses.forEach((status) => {
      expect(status).toBeInstanceOf(Status);
      expect(typeof status.post).toBe("string");
      expect(status.user).toBeInstanceOf(User);
      expect(typeof status.timestamp).toBe("number");
    });
    expect(typeof hasMore).toBe("boolean");
  });
});
