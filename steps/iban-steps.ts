import { test } from '../utils/fixtures';
import { expect } from '../utils/custom-expect';
import { RequestHandler } from '../utils/request-handler';
import { HeadersBuilder } from '../utils/headers-builder';
import { Endpoints } from '../utils/endpoints';
import ibanInitTrxRequestPayload from '../request-objects/iban/POST-iban-init.json';
import ibanConfirmTrxRequestPayload from '../request-objects/iban/POST-iban-confirm.json';

export class IbanSteps {
  constructor(private api: RequestHandler) {}

  async initSession(platform: 'Android' | 'iOS') {
    return await test.step('Init IBAN session', async () => {
      const response = await this.api
        .path(Endpoints.Iban.Sessions)
        .headers(HeadersBuilder.commonHeaders(platform))
        .postRequest(200);

      const sessionId = response?.result?.sessionId;
      expect(sessionId, 'Session ID should be returned').toBeTruthy();
      return sessionId;
    });
  }

  async initTransaction(platform: 'Android' | 'iOS', sessionId: string) {
    return await test.step('Init IBAN transaction', async () => {
      const response = await this.api
        .path(Endpoints.Iban.Transactions)
        .headers(HeadersBuilder.commonHeaders(platform, sessionId))
        .body(ibanInitTrxRequestPayload)
        .postRequest(200);

      expect(response?.result?.id, 'Transaction ID should be returned').toBeTruthy();

      return {
        processId: response.result.confirmation.processId,
        transactionId: response.result.id,
      };
    });
  }

  async confirmTransaction(platform: 'Android' | 'iOS', transactionId: string, sessionId: string) {
    return await test.step(`Confirm IBAN transaction [transactionId: ${transactionId}]`, async () => {
      const response = await this.api
        .path(Endpoints.Iban.TransactionsConfirm(transactionId))
        .headers(HeadersBuilder.commonHeaders(platform, sessionId))
        .body(ibanConfirmTrxRequestPayload)
        .postRequest(200);

      expect(response?.result?.id, 'Trx ID should be returned').toBeTruthy();
      return response;
    });
  }
}
