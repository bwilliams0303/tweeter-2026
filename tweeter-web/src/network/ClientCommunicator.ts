// AI-assisted: see AI-ATTRIBUTION.md
import { TweeterRequest, TweeterResponse } from "tweeter-shared";

export class ClientCommunicator {
  private serverUrl: string;

  public constructor(serverUrl: string) {
    this.serverUrl = serverUrl;
  }

  public async doPost<REQ extends TweeterRequest, RES extends TweeterResponse>(
    request: REQ,
    endpoint: string
  ): Promise<RES> {
    const httpResponse = await fetch(this.serverUrl + endpoint, {
      method: "POST",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify(request),
    });

    if (httpResponse.ok) {
      const response: RES = await httpResponse.json();
      return response;
    }

    const errorBody: { errorMessage: string } = await httpResponse.json();
    throw new Error(this.removeErrorTag(errorBody.errorMessage));
  }

  private removeErrorTag(errorMessage: string): string {
    return errorMessage.replace(/^\[[a-z-]+\]\s*/, "");
  }
}
