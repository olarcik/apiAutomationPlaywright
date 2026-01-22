import { test } from '../utils/fixtures';
import { expect } from '../utils/custom-expect';
import { RequestHandler } from '../utils/request-handler';
import { HeadersBuilder } from '../utils/headers-builder';
import { Endpoints } from '../utils/endpoints';
import a2aInitTrxRequestPayload from '../request-objects/a2a/POST-a2a-init.json';
import a2aConfirmTrxRequestPayload from '../request-objects/a2a/POST-a2a-confirm.json';


export class A2ASteps {
  constructor(private api: RequestHandler) {}

  async initSession(platform: 'Android' | 'iOS') {
    return await test.step('Init A2A session', async () => {
      const response = await this.api
        .path(Endpoints.A2A.Sessions)
        .headers(HeadersBuilder.commonHeaders(platform))
        .postRequest(200);

      const sessionId = response?.result?.sessionId;
      expect(sessionId, 'Session ID should be returned').toBeTruthy();
      return sessionId;
    });
  }

  async initTransaction(platform: 'Android' | 'iOS', sessionId: string) {
    return await test.step('Init A2A transaction', async () => {
      const response = await this.api
        .path(Endpoints.A2A.Transactions)
        .headers(HeadersBuilder.commonHeaders(platform, sessionId))
        .body(a2aInitTrxRequestPayload)
        .postRequest(200);

    return response;
    });
  }

  async confirmTransaction(platform: 'Android' | 'iOS', transactionId: string, sessionId: string) {
    return await test.step('Confirm A2A transaction', async () => {
      const response = await this.api
        .path(Endpoints.A2A.TransactionsConfirm)
        .headers(HeadersBuilder.commonHeaders(platform, sessionId))
        .body(a2aConfirmTrxRequestPayload)
        .postRequest(200);

      return response;
    });
  }
}
