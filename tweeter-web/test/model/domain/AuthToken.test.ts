// AI-assisted: see AI-ATTRIBUTION.md
import { AuthToken, AuthTokenDto } from "tweeter-shared";

describe("AuthToken", () => {
  const authTokenDto: AuthTokenDto = {
    token: "abc-123",
    timestamp: 1700000000000,
  };

  it("returns a dto holding its token and timestamp", () => {
    const authToken = new AuthToken("abc-123", 1700000000000);

    expect(authToken.dto).toEqual({
      token: "abc-123",
      timestamp: 1700000000000,
    });
  });

  it("builds an auth token from a dto", () => {
    const authToken = AuthToken.fromDto(authTokenDto);

    expect(authToken).toBeInstanceOf(AuthToken);
    expect(authToken?.token).toBe("abc-123");
    expect(authToken?.timestamp).toBe(1700000000000);
  });

  it("returns null when the dto is null", () => {
    expect(AuthToken.fromDto(null)).toBeNull();
  });
});
