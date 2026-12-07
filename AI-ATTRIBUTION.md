## 2026-11-23: tweeter-server/package.json (new file), tweeter-server/package-lock.json (new file)
- Tool: Claude Code
- Task: Create the tweeter-server module's package.json with its build scripts and dependencies, and install it.
- Review: ✅ Read package.json against the course's server setup notes and confirmed the three build scripts and the file link to tweeter-shared.

## 2026-11-23: tweeter-server/.gitignore (new file)
- Tool: Claude Code
- Task: Ignore node_modules and dist in tweeter-server.
- Review: ✅ Confirmed node_modules and dist are ignored and that git status shows neither folder.

## 2026-11-23: tweeter-server/tsconfig.json (new file), tweeter-server/src/temp.ts (new file)
- Tool: Claude Code
- Task: Configure tweeter-server for TypeScript and add one temporary source file to prove the module builds.
- Review: ✅ Compared tsconfig.json with the course's recommended file and ran the server build to see the placeholder compile into dist.

## 2026-11-23: tweeter-shared/src/model/dto/UserDto.ts (new file), tweeter-shared/src/model/domain/User.ts (modified), tweeter-shared/src/index.ts (modified), tweeter-web/test/model/domain/User.test.ts (new file)
- Tool: Claude Code
- Task: Add a UserDto data-transfer interface, a dto getter and a fromDto method on User, export UserDto from tweeter-shared, and test the conversions.
- Review: ✅ Read the dto getter and fromDto, checked that fromDto(null) returns null, and ran the three new tests with the rest of the suite.

## 2026-11-24: tweeter-shared/src/model/net/request/TweeterRequest.ts (new file), tweeter-shared/src/model/net/response/TweeterResponse.ts (new file), tweeter-shared/src/model/net/request/PagedItemRequest.ts (new file), tweeter-shared/src/model/net/response/PagedItemResponse.ts (new file), tweeter-shared/src/index.ts (modified)
- Tool: Claude Code
- Task: Add the shared request and response interfaces for a page of items and export them from tweeter-shared.
- Review: ✅ Checked each interface's fields against the paged request and response the client needs and confirmed all four are exported with export type.

## 2026-11-24: tweeter-server/src/model/service/FollowService.ts (new file), tweeter-server/src/lambda/follow/GetFolloweesLambda.ts (new file), tweeter-server/src/temp.ts (deleted)
- Tool: Claude Code
- Task: Add a server FollowService that returns a page of followees as UserDtos from FakeData, and a get-followees Lambda handler that delegates to it. Remove the temporary source file.
- Review: ✅ Ran the compiled handler with node for two pages and confirmed ten UserDto items per page with no overlap and that temp.ts was gone.

## 2026-11-25: tweeter-server/template.yaml (new file), tweeter-server/samconfig.toml (new file), tweeter-server/package.json (modified), tweeter-server/.gitignore (modified)
- Tool: Claude Code
- Task: Add the AWS SAM template and config that deploy GetFolloweesLambda behind a POST /followee/list endpoint, a "layer" script that copies node_modules into the Lambda layer folder, and ignore rules for the layer and SAM build folders.
- Review: ✅ Read the template against the course version, confirmed one endpoint on nodejs22.x and no example tables, then ran sam validate, sam build and the first deploy.

## 2026-11-25: tweeter-web/src/network/ClientCommunicator.ts (new file), tweeter-web/src/network/ServerFacade.ts (new file)
- Tool: Claude Code
- Task: Add ClientCommunicator, which posts a JSON request to the server, and ServerFacade, which calls the get-followees endpoint and converts the response into User objects.
- Review: ✅ Read both classes against the course's sample code and confirmed doPost throws the server's errorMessage and getMoreFollowees converts the items to User objects.

## 2026-11-29: tweeter-web/src/model/service/FollowService.ts (modified)
- Tool: Claude Code
- Task: Make the client FollowService load followees from the deployed server through ServerFacade instead of FakeData.
- Review: ✅ Opened the followees page in the local app and confirmed it loads all 21 users through three POSTs to /followee/list.

## 2026-11-29: tweeter-server/src/model/service/FollowService.ts (modified), tweeter-server/src/lambda/follow/GetFollowersLambda.ts (new file), tweeter-server/template.yaml (modified)
- Tool: Claude Code
- Task: Add the server side of get-followers: a loadMoreFollowers method that shares its paging logic with loadMoreFollowees, a GetFollowersLambda handler, and a POST /follower/list endpoint in the SAM template.
- Review: ✅ Confirmed both paging methods share getPageOfUserDtos, ran both compiled handlers with node, and ran sam validate before deploying.

## 2026-11-29: tweeter-web/src/network/ServerFacade.ts (modified), tweeter-web/src/model/service/FollowService.ts (modified)
- Tool: Claude Code
- Task: Make the client load followers from the server's /follower/list endpoint: add getMoreFollowers to ServerFacade and switch loadMoreFollowers to it, sharing the common logic with the followee versions.
- Review: ✅ Opened the followers page in the local app after the deploy and confirmed it loads from /follower/list, and that the facade and service each share their common code.

## 2026-11-29: tweeter-server/template.yaml (modified)
- Tool: Claude Code
- Task: Rename the JSON field in the 400, 401 and 500 response templates from "error" to "errorMessage" so the server's error body matches what ClientCommunicator reads.
- Review: ✅ Confirmed the diff is only the three renamed fields and read the deployed 400 response template to see errorMessage live.

## 2026-11-29: tweeter-shared/src/model/net/request/UserRequest.ts (new file), tweeter-shared/src/model/net/response/CountResponse.ts (new file), tweeter-shared/src/index.ts (modified), tweeter-server/src/model/service/FollowService.ts (modified), tweeter-server/src/lambda/follow/GetFolloweeCountLambda.ts (new file), tweeter-server/template.yaml (modified)
- Tool: Claude Code
- Task: Add the server side of get-followee-count: UserRequest and CountResponse types, a getFolloweeCount service method, a GetFolloweeCountLambda handler, and a POST /followee/count endpoint in the SAM template.
- Review: ✅ Checked the two new types and their exports, ran the compiled handler with node, and noted that FakeData's count is random on each call.

## 2026-11-29: tweeter-server/src/model/service/FollowService.ts (modified), tweeter-server/src/lambda/follow/GetFollowerCountLambda.ts (new file), tweeter-server/template.yaml (modified)
- Tool: Claude Code
- Task: Add the server side of get-follower-count: a getFollowerCount service method, a GetFollowerCountLambda handler, and a POST /follower/count endpoint in the SAM template.
- Review: ✅ Confirmed the handler calls getFollowerCount and not the followee version, ran it with node, and called the live endpoint after deploying.

## 2026-11-29: tweeter-web/src/network/ServerFacade.ts (modified), tweeter-web/src/model/service/FollowService.ts (modified)
- Tool: Claude Code
- Task: Make the client get followee and follower counts from the server: add getFolloweeCount and getFollowerCount to ServerFacade with a shared private method, and switch the FollowService count methods to them.
- Review: ✅ Signed in on the local app and confirmed the side panel's counts come from POSTs to /followee/count and /follower/count.

## 2026-11-29: tweeter-shared/src/model/net/request/IsFollowerRequest.ts (new file), tweeter-shared/src/model/net/response/IsFollowerResponse.ts (new file), tweeter-shared/src/index.ts (modified), tweeter-server/src/model/service/FollowService.ts (modified), tweeter-server/src/lambda/follow/GetIsFollowerStatusLambda.ts (new file), tweeter-server/template.yaml (modified)
- Tool: Claude Code
- Task: Add the server side of the is-follower check: IsFollowerRequest and IsFollowerResponse types, a getIsFollowerStatus service method, a GetIsFollowerStatusLambda handler, and a POST /follow/status endpoint in the SAM template.
- Review: ✅ Checked the two new types and their exports, ran the compiled handler with node, and called the live /follow/status endpoint after deploying.

## 2026-11-29: tweeter-shared/src/model/net/response/FollowCountsResponse.ts (new file), tweeter-shared/src/index.ts (modified), tweeter-server/src/model/service/FollowService.ts (modified), tweeter-server/src/lambda/follow/FollowLambda.ts (new file), tweeter-server/src/lambda/follow/UnfollowLambda.ts (new file), tweeter-server/template.yaml (modified)
- Tool: Claude Code
- Task: Add the server side of follow and unfollow: a FollowCountsResponse type, follow and unfollow service methods that return the follower and followee counts, FollowLambda and UnfollowLambda handlers, and POST /follow/create and /follow/delete endpoints in the SAM template.
- Review: ✅ Confirmed follow and unfollow share getFollowCounts with no fake wait, ran both compiled handlers with node, and called both live endpoints after deploying.

## 2026-11-29: tweeter-web/src/network/ServerFacade.ts (modified), tweeter-web/src/model/service/FollowService.ts (modified)
- Tool: Claude Code
- Task: Make the client use the server for the is-follower check, follow and unfollow: add getIsFollowerStatus, follow and unfollow to ServerFacade, switch the FollowService methods to them, and remove the two-second wait and the FakeData import.
- Review: ✅ Clicked Follow and Unfollow on a user in the local app and confirmed each calls its own endpoint and updates the button and counts.

## 2026-11-29: tweeter-web/src/network/ServerFacade.ts (modified)
- Tool: Claude Code
- Task: Move the repeated post-then-check-success logic in ServerFacade into one private method and have getMoreUsers, getCount, getFollowCounts and getIsFollowerStatus use it, without changing any public method.
- Review: ✅ Confirmed the success check now lives only in postAndCheckSuccess, that all four callers use it, and that no public method signature changed.

## 2026-11-30: tweeter-shared/src/model/dto/StatusDto.ts (new file), tweeter-shared/src/model/domain/Status.ts (modified), tweeter-shared/src/index.ts (modified), tweeter-web/test/model/domain/Status.test.ts (new file)
- Tool: Claude Code
- Task: Add a StatusDto data-transfer interface, a dto getter and a fromDto method on Status, export StatusDto from tweeter-shared, and test the conversions.
- Review: ✅ Read the dto getter and fromDto, confirmed segments are left out of StatusDto and rebuilt by the constructor, and ran the three new tests with the rest of the suite.

## 2026-11-30: tweeter-server/src/model/service/StatusService.ts (new file), tweeter-server/src/lambda/status/GetStoryLambda.ts (new file), tweeter-server/src/lambda/status/GetFeedLambda.ts (new file), tweeter-server/template.yaml (modified)
- Tool: Claude Code
- Task: Add the server side of the story and feed pages: a StatusService whose loadMoreStoryItems and loadMoreFeedItems share one private paging method, GetStoryLambda and GetFeedLambda handlers, and POST /status/story and /status/feed endpoints in the SAM template.
- Review: ✅ Confirmed story and feed share getPageOfStatusDtos, paged both compiled handlers to the end with node (44 statuses, no repeats), and ran sam validate.

## 2026-12-01: tweeter-shared/src/model/net/request/PostStatusRequest.ts (new file), tweeter-shared/src/index.ts (modified), tweeter-server/src/model/service/StatusService.ts (modified), tweeter-server/src/lambda/status/PostStatusLambda.ts (new file), tweeter-server/template.yaml (modified)
- Tool: Claude Code
- Task: Add the server side of posting a status: a PostStatusRequest type, a postStatus service method that accepts the status without storing it, a PostStatusLambda handler that reports success, and a POST /status/post endpoint in the SAM template.
- Review: ✅ Checke dPostStatusRequest and its export confirmed postStatus stores nothing and does not wait ran the compiled handler with node, an d ran sam validate

## 2026-12-01: tweeter-web/src/network/ServerFacade.ts (modified), tweeter-web/src/model/service/StatusService.ts (modified)
- Tool: Claude Code
- Task: Make the client use the server for the story, feed and post-status calls: add getMoreStoryItems, getMoreFeedItems and postStatus to ServerFacade, generalize getMoreUsers into a getMoreItems method shared by users and statuses, and switch the StatusService methods to the facade, removing the two-second wait and the FakeData import.
- Review: ✅ Read the shared getMoreItems paging method and both converters, reran the type check, tests and build, and loaded the feed and story and posted a status in the browser against the deployed endpoints.

## 2026-12-01: tweeter-shared/src/model/net/request/GetUserRequest.ts (new file), tweeter-shared/src/model/net/response/GetUserResponse.ts (new file), tweeter-shared/src/index.ts (modified), tweeter-server/src/model/service/UserService.ts (new file), tweeter-server/src/lambda/user/GetUserLambda.ts (new file), tweeter-server/template.yaml (modified)
- Tool: Claude Code
- Task: Add the server side of get user: GetUserRequest and GetUserResponse types, a server UserService whose getUser looks the alias up in FakeData and returns its dto or null, a GetUserLambda handler, and a POST /user/get endpoint in the SAM template.
- Review: ✅ Checked both new types and their exports, ran the compiled handler with a real alias and a missing one, and ran sam validate.

## 2026-12-01: tweeter-shared/src/model/dto/AuthTokenDto.ts (new file), tweeter-shared/src/model/domain/AuthToken.ts (modified), tweeter-shared/src/model/net/request/LoginRequest.ts (new file), tweeter-shared/src/model/net/response/AuthResponse.ts (new file), tweeter-shared/src/index.ts (modified), tweeter-web/test/model/domain/AuthToken.test.ts (new file), tweeter-server/src/model/service/UserService.ts (modified), tweeter-server/src/lambda/user/LoginLambda.ts (new file), tweeter-server/template.yaml (modified)
- Tool: Claude Code
- Task: Add the server side of login: an AuthTokenDto with dto and fromDto conversions on AuthToken and tests for them, LoginRequest and AuthResponse types, a login method on the server UserService that returns FakeData's first user and auth token or throws "Invalid alias or password", a LoginLambda handler, and a POST /user/login endpoint in the SAM template.
- Review: compared the AuthToken dto and fromDto methods and their tests with User's, ran the compiled login handler with node, reran the tests at 7 suites and 25, and ran sam validate

## 2026-12-01: tweeter-shared/src/model/net/request/RegisterRequest.ts (new file), tweeter-shared/src/model/net/request/LogoutRequest.ts (new file), tweeter-shared/src/index.ts (modified), tweeter-server/src/model/service/UserService.ts (modified), tweeter-server/src/lambda/user/RegisterLambda.ts (new file), tweeter-server/src/lambda/user/LogoutLambda.ts (new file), tweeter-server/template.yaml (modified)
- Tool: Claude Code
- Task: Add the server side of register and logout: RegisterRequest and LogoutRequest types, register and logout methods on the server UserService with register sharing its user lookup with login, RegisterLambda and LogoutLambda handlers, and POST /user/register and /user/logout endpoints in the SAM template. Tag the no-user errors as "[unauthorized] Invalid alias or password" for login and "[bad-request] Invalid registration" for register so API Gateway maps them to 401 and 400.
- Review: sent it back once to tag the two error messages, then confirmed both tagged messages match the template's error patterns, ran the compiled register, logout and login handlers with node, and ran sam validate

## 2026-12-01: tweeter-web/src/network/ServerFacade.ts (modified), tweeter-web/src/model/service/UserService.ts (modified)
- Tool: Claude Code
- Task: Make the client use the server for get user, login, register and logout: add getUser, login, register and logout to ServerFacade with login and register sharing one private method that converts the AuthResponse, and switch the UserService methods to the facade, sending the image as base64 and removing the one-second wait and the FakeData import.
- Review: ✅ Read the shared authenticate method, confirmed nothing in tweeter-web/src imports FakeData, reran the type check, tests and build, and called login, register, getUser and logout on the client UserService in the browser against the deployed endpoints.

## 2026-12-01: tweeter-web/test/network/ServerFacade.test.ts (new file), tweeter-web/package.json (modified), package-lock.json (modified)
- Tool: Claude Code
- Task: Add integration tests that call the deployed server through ServerFacade for register, getMoreFollowers and getFollowerCount, asserting on types and shape, and install isomorphic-fetch as a dev dependency of tweeter-web so fetch exists in Jest's jsdom environment.
- Review: approved the isomorphic-fetch dependency before it was installed, read the three tests to confirm they use no mocks, checked the lock file only gained that packages dependencies, and reran the tests at 8 suites and 28 against the live server.

## 2026-12-01: tweeter-web/test/model/service/StatusService.test.ts (new file)
- Tool: Claude Code
- Task: Add an integration test that calls the client StatusService's loadMoreStoryItems for @allen against the deployed server with a real AuthToken and no mocks, checking that it returns a page of Status objects with a post, a User and a timestamp, and a boolean for whether there are more.
- Review: ✅ Read the test to confirm it uses the real StatusService with no mocks, then reran the type check, the full test run (9 suites, 29 tests) and the build.

## 2026-12-02: tweeter-server/src/lambda/RequestValidation.ts (new file) and the seven follow Lambdas in tweeter-server/src/lambda/follow/
- Tool: Claude Code
- Task: Make the followee list, follower list, followee count, follower count, follow status, follow and unfollow Lambdas throw an Error whose message starts with "[bad-request]" when a required request field is missing or empty, with the check in one shared module so API Gateway maps it to a 400.
- Review: ✅ Read the validation module and the seven handler changes, rebuilt the server, and ran each handler locally with a good request and a request missing a field to confirm the [bad-request] error.

## 2026-12-02: tweeter-server/src/lambda/RequestValidation.ts and the status and user Lambdas in tweeter-server/src/lambda/status/ and tweeter-server/src/lambda/user/
- Tool: Claude Code
- Task: Add validators for PostStatusRequest, GetUserRequest, LoginRequest, RegisterRequest and LogoutRequest to RequestValidation.ts, reuse validatePagedItemRequest for story and feed, and call them as the first line of the story, feed, post status, get user, login, register and logout Lambdas so a missing or empty required field throws "[bad-request] Missing required field(s): ..." and maps to a 400.
- Review: ✅ Read the five new validators and the seven handler changes, rebuilt the server, and ran each handler locally with a good request and a request missing a field to confirm the [bad-request] error.

## 2026-12-02: tweeter-web/src/network/ClientCommunicator.ts
- Tool: Claude Code
- Task: Make ClientCommunicator remove a leading bracketed tag such as "[bad-request] ", "[unauthorized] " or "[internal-server-error] " from the server's errorMessage before throwing, so the user sees only the sentence, and leave untagged messages unchanged.
- Review: ✅ Read the change, called the deployed server through ClientCommunicator to confirm a 400 comes back without its tag and a good request still succeeds, and reran the type check, tests and build.

## 2026-12-02: tweeter-server/template.yaml
- Tool: Claude Code
- Task: Add a summary and a description to each of the fourteen POST methods in the swagger definition, with field names taken from the tweeter-shared request and response types, saying what each endpoint does, what the request body must contain, what comes back, and that a missing required field returns a 400.
- Review: ✅ Read all fourteen summaries and descriptions against the request and response fields, confirmed the diff only adds lines, and reran sam validate with and without --lint.
