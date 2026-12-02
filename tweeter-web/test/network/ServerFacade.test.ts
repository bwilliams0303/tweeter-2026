// AI-assisted: see AI-ATTRIBUTION.md
import "isomorphic-fetch";
import { Buffer } from "buffer";
import { AuthToken, User, UserDto } from "tweeter-shared";
import { ServerFacade } from "../../src/network/ServerFacade";

describe("ServerFacade", () => {
  const serverFacade = new ServerFacade();
  const userDto: UserDto = {
    firstName: "Allen",
    lastName: "Anderson",
    alias: "@allen",
    imageUrl: "https://example.com/allen.png",
  };

  it("registers a user and returns the user and an auth token", async () => {
    const [user, authToken] = await serverFacade.register({
      firstName: "Test",
      lastName: "User",
      alias: "@testuser",
      password: "password",
      userImageBytes: Buffer.from("fake image bytes").toString("base64"),
      imageFileExtension: "png",
    });

    expect(user).toBeInstanceOf(User);
    expect(typeof user.alias).toBe("string");
    expect(authToken).toBeInstanceOf(AuthToken);
    expect(typeof authToken.token).toBe("string");
    expect(typeof authToken.timestamp).toBe("number");
  });

  it("returns a page of followers and whether there are more", async () => {
    const [followers, hasMore] = await serverFacade.getMoreFollowers({
      token: "fake-token",
      userAlias: "@allen",
      pageSize: 10,
      lastItem: null,
    });

    expect(followers.length).toBeGreaterThan(0);
    expect(followers.length).toBeLessThanOrEqual(10);
    followers.forEach((follower) => expect(follower).toBeInstanceOf(User));
    expect(typeof hasMore).toBe("boolean");
  });

  it("returns the follower count as a number", async () => {
    const followerCount = await serverFacade.getFollowerCount({
      token: "fake-token",
      user: userDto,
    });

    expect(typeof followerCount).toBe("number");
    expect(Number.isInteger(followerCount)).toBe(true);
    expect(followerCount).toBeGreaterThanOrEqual(0);
  });
});
