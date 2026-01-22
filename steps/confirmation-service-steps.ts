import { test } from '../utils/fixtures';
import { HeadersBuilder } from '../utils/headers-builder';
import { RequestHandler } from '../utils/request-handler';
import confirmCompleteRequestPayload from '../request-objects/POST-confirmation-complete.json';

export class ConfirmationServiceSteps {
  constructor(private api: RequestHandler) {}

  async start(processId: string, platform: 'Android' | 'iOS') {
    return await test.step(`Start OTP confirmation [processId: ${processId}]`, async () => {
      const response = await this.api
        .confirmationStart(processId)
        .headers(HeadersBuilder.confirmationServiceHeaders(platform))
        .postRequest(200);
      return response;
    });
  }

  async complete(processId: string, platform: 'Android' | 'iOS') {
    return await test.step(`Complete OTP confirmation [processId: ${processId}]`, async () => {
      const response = await this.api
        .confirmationComplete(processId)
        .headers(HeadersBuilder.confirmationServiceHeaders(platform))
        .body(confirmCompleteRequestPayload)
        .postRequest(200);
      return response;
    });
  }
}
