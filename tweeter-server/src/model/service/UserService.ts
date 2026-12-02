// AI-assisted: see AI-ATTRIBUTION.md
import { AuthTokenDto, FakeData, UserDto } from "tweeter-shared";

export class UserService {
  public async getUser(token: string, alias: string): Promise<UserDto | null> {
    const user = FakeData.instance.findUserByAlias(alias);
    return user === null ? null : user.dto;
  }

  public async login(
    alias: string,
    password: string
  ): Promise<[UserDto, AuthTokenDto]> {
    return this.getFirstUserAndAuthToken(
      "[unauthorized] Invalid alias or password"
    );
  }

  public async register(
    firstName: string,
    lastName: string,
    alias: string,
    password: string,
    userImageBytes: string,
    imageFileExtension: string
  ): Promise<[UserDto, AuthTokenDto]> {
    return this.getFirstUserAndAuthToken("[bad-request] Invalid registration");
  }

  public async logout(token: string): Promise<void> {}

  private getFirstUserAndAuthToken(
    noUserMessage: string
  ): [UserDto, AuthTokenDto] {
    const user = FakeData.instance.firstUser;

    if (user === null) {
      throw new Error(noUserMessage);
    }

    return [user.dto, FakeData.instance.authToken.dto];
  }
}
