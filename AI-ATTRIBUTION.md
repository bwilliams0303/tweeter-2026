## 2026-11-23: tweeter-server/package.json (new file), tweeter-server/package-lock.json (new file)
- Tool: Claude Code
- Task: Create the tweeter-server module's package.json with its build scripts and dependencies, and install it.
- Review: ✅

## 2026-11-23: tweeter-server/.gitignore (new file)
- Tool: Claude Code
- Task: Ignore node_modules and dist in tweeter-server.
- Review: ✅

## 2026-11-23: tweeter-server/tsconfig.json (new file), tweeter-server/src/temp.ts (new file)
- Tool: Claude Code
- Task: Configure tweeter-server for TypeScript and add one temporary source file to prove the module builds.
- Review: ✅

## 2026-11-23: tweeter-shared/src/model/dto/UserDto.ts (new file), tweeter-shared/src/model/domain/User.ts (modified), tweeter-shared/src/index.ts (modified), tweeter-web/test/model/domain/User.test.ts (new file)
- Tool: Claude Code
- Task: Add a UserDto data-transfer interface, a dto getter and a fromDto method on User, export UserDto from tweeter-shared, and test the conversions.
- Review: ✅

## 2026-11-24: tweeter-shared/src/model/net/request/TweeterRequest.ts (new file), tweeter-shared/src/model/net/response/TweeterResponse.ts (new file), tweeter-shared/src/model/net/request/PagedItemRequest.ts (new file), tweeter-shared/src/model/net/response/PagedItemResponse.ts (new file), tweeter-shared/src/index.ts (modified)
- Tool: Claude Code
- Task: Add the shared request and response interfaces for a page of items and export them from tweeter-shared.
- Review: ✅

## 2026-11-24: tweeter-server/src/model/service/FollowService.ts (new file), tweeter-server/src/lambda/follow/GetFolloweesLambda.ts (new file), tweeter-server/src/temp.ts (deleted)
- Tool: Claude Code
- Task: Add a server FollowService that returns a page of followees as UserDtos from FakeData, and a get-followees Lambda handler that delegates to it. Remove the temporary source file.
- Review: ✅

## 2026-11-25: tweeter-server/template.yaml (new file), tweeter-server/samconfig.toml (new file), tweeter-server/package.json (modified), tweeter-server/.gitignore (modified)
- Tool: Claude Code
- Task: Add the AWS SAM template and config that deploy GetFolloweesLambda behind a POST /followee/list endpoint, a "layer" script that copies node_modules into the Lambda layer folder, and ignore rules for the layer and SAM build folders.
- Review: ✅

## 2026-11-25: tweeter-web/src/network/ClientCommunicator.ts (new file), tweeter-web/src/network/ServerFacade.ts (new file)
- Tool: Claude Code
- Task: Add ClientCommunicator, which posts a JSON request to the server, and ServerFacade, which calls the get-followees endpoint and converts the response into User objects.
- Review: ✅

## 2026-11-29: tweeter-web/src/model/service/FollowService.ts (modified)
- Tool: Claude Code
- Task: Make the client FollowService load followees from the deployed server through ServerFacade instead of FakeData.
- Review: ✅

## 2026-11-29: tweeter-server/src/model/service/FollowService.ts (modified), tweeter-server/src/lambda/follow/GetFollowersLambda.ts (new file), tweeter-server/template.yaml (modified)
- Tool: Claude Code
- Task: Add the server side of get-followers: a loadMoreFollowers method that shares its paging logic with loadMoreFollowees, a GetFollowersLambda handler, and a POST /follower/list endpoint in the SAM template.
- Review: ✅

## 2026-11-29: tweeter-web/src/network/ServerFacade.ts (modified), tweeter-web/src/model/service/FollowService.ts (modified)
- Tool: Claude Code
- Task: Make the client load followers from the server's /follower/list endpoint: add getMoreFollowers to ServerFacade and switch loadMoreFollowers to it, sharing the common logic with the followee versions.
- Review: ✅

## 2026-11-29: tweeter-server/template.yaml (modified)
- Tool: Claude Code
- Task: Rename the JSON field in the 400, 401 and 500 response templates from "error" to "errorMessage" so the server's error body matches what ClientCommunicator reads.
- Review: ✅

## 2026-11-29: tweeter-shared/src/model/net/request/UserRequest.ts (new file), tweeter-shared/src/model/net/response/CountResponse.ts (new file), tweeter-shared/src/index.ts (modified), tweeter-server/src/model/service/FollowService.ts (modified), tweeter-server/src/lambda/follow/GetFolloweeCountLambda.ts (new file), tweeter-server/template.yaml (modified)
- Tool: Claude Code
- Task: Add the server side of get-followee-count: UserRequest and CountResponse types, a getFolloweeCount service method, a GetFolloweeCountLambda handler, and a POST /followee/count endpoint in the SAM template.
- Review: ✅

## 2026-11-29: tweeter-server/src/model/service/FollowService.ts (modified), tweeter-server/src/lambda/follow/GetFollowerCountLambda.ts (new file), tweeter-server/template.yaml (modified)
- Tool: Claude Code
- Task: Add the server side of get-follower-count: a getFollowerCount service method, a GetFollowerCountLambda handler, and a POST /follower/count endpoint in the SAM template.
- Review: ✅

## 2026-11-29: tweeter-web/src/network/ServerFacade.ts (modified), tweeter-web/src/model/service/FollowService.ts (modified)
- Tool: Claude Code
- Task: Make the client get followee and follower counts from the server: add getFolloweeCount and getFollowerCount to ServerFacade with a shared private method, and switch the FollowService count methods to them.
- Review: ✅

## 2026-11-29: tweeter-shared/src/model/net/request/IsFollowerRequest.ts (new file), tweeter-shared/src/model/net/response/IsFollowerResponse.ts (new file), tweeter-shared/src/index.ts (modified), tweeter-server/src/model/service/FollowService.ts (modified), tweeter-server/src/lambda/follow/GetIsFollowerStatusLambda.ts (new file), tweeter-server/template.yaml (modified)
- Tool: Claude Code
- Task: Add the server side of the is-follower check: IsFollowerRequest and IsFollowerResponse types, a getIsFollowerStatus service method, a GetIsFollowerStatusLambda handler, and a POST /follow/status endpoint in the SAM template.
- Review: TODO

## 2026-11-29: tweeter-shared/src/model/net/response/FollowCountsResponse.ts (new file), tweeter-shared/src/index.ts (modified), tweeter-server/src/model/service/FollowService.ts (modified), tweeter-server/src/lambda/follow/FollowLambda.ts (new file), tweeter-server/src/lambda/follow/UnfollowLambda.ts (new file), tweeter-server/template.yaml (modified)
- Tool: Claude Code
- Task: Add the server side of follow and unfollow: a FollowCountsResponse type, follow and unfollow service methods that return the follower and followee counts, FollowLambda and UnfollowLambda handlers, and POST /follow/create and /follow/delete endpoints in the SAM template.
- Review: TODO

## 2026-11-29: tweeter-web/src/network/ServerFacade.ts (modified), tweeter-web/src/model/service/FollowService.ts (modified)
- Tool: Claude Code
- Task: Make the client use the server for the is-follower check, follow and unfollow: add getIsFollowerStatus, follow and unfollow to ServerFacade, switch the FollowService methods to them, and remove the two-second wait and the FakeData import.
- Review: TODO
