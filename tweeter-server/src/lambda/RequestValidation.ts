// AI-assisted: see AI-ATTRIBUTION.md
import {
  GetUserRequest,
  IsFollowerRequest,
  LoginRequest,
  LogoutRequest,
  PagedItemRequest,
  PostStatusRequest,
  RegisterRequest,
  UserRequest,
} from "tweeter-shared";

const isMissing = (value: unknown): boolean =>
  value === undefined || value === null || value === "";

const validateRequiredFields = <Request extends object>(
  request: Request,
  requiredFields: (keyof Request & string)[]
): void => {
  const missingFields = requiredFields.filter((field) =>
    isMissing(request[field])
  );

  if (missingFields.length > 0) {
    throw new Error(
      `[bad-request] Missing required field(s): ${missingFields.join(", ")}`
    );
  }
};

export const validatePagedItemRequest = <ItemDto>(
  request: PagedItemRequest<ItemDto>
): void => {
  validateRequiredFields(request, ["token", "userAlias", "pageSize"]);
};

export const validateUserRequest = (request: UserRequest): void => {
  validateRequiredFields(request, ["token", "user"]);
};

export const validateIsFollowerRequest = (request: IsFollowerRequest): void => {
  validateRequiredFields(request, ["token", "user", "selectedUser"]);
};

export const validatePostStatusRequest = (request: PostStatusRequest): void => {
  validateRequiredFields(request, ["token", "newStatus"]);
};

export const validateGetUserRequest = (request: GetUserRequest): void => {
  validateRequiredFields(request, ["token", "alias"]);
};

export const validateLoginRequest = (request: LoginRequest): void => {
  validateRequiredFields(request, ["alias", "password"]);
};

export const validateRegisterRequest = (request: RegisterRequest): void => {
  validateRequiredFields(request, [
    "firstName",
    "lastName",
    "alias",
    "password",
    "userImageBytes",
    "imageFileExtension",
  ]);
};

export const validateLogoutRequest = (request: LogoutRequest): void => {
  validateRequiredFields(request, ["token"]);
};
