// AI-assisted: see AI-ATTRIBUTION.md
import { Status, User } from "tweeter-shared";

describe("Status", () => {
  const user = new User("Allen", "Anderson", "@allen", "https://example.com/allen.png");
  const status = new Status("Hello @amy", user, 1700000000000);

  it("returns a dto holding its post, user dto and timestamp", () => {
    expect(status.dto).toEqual({
      post: "Hello @amy",
      user: {
        firstName: "Allen",
        lastName: "Anderson",
        alias: "@allen",
        imageUrl: "https://example.com/allen.png",
      },
      timestamp: 1700000000000,
    });
  });

  it("keeps the post, user alias and timestamp through a dto round trip", () => {
    const rebuiltStatus = Status.fromDto(status.dto);

    expect(rebuiltStatus).toBeInstanceOf(Status);
    expect(rebuiltStatus?.post).toBe("Hello @amy");
    expect(rebuiltStatus?.user.alias).toBe("@allen");
    expect(rebuiltStatus?.timestamp).toBe(1700000000000);
  });

  it("returns null when the dto is null", () => {
    expect(Status.fromDto(null)).toBeNull();
  });
});
