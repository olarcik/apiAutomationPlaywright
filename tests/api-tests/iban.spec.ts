import { test } from '../../utils/fixtures';
import { IbanSteps } from '../../steps/iban-steps';
import { ConfirmationServiceSteps } from '../../steps/confirmation-service-steps';

test('@iban - Base flow transaction', async ({ api }) => {
  const ibanStep = new IbanSteps(api);
  const confirmationServiceStep = new ConfirmationServiceSteps(api);

  //Session initialization
  const sessionId = await ibanStep.initSession('Android');

  //Transaction initialization
  const { processId, transactionId } = await ibanStep.initTransaction('Android', sessionId);
  
  //Confirmation on Confirm Service
  await confirmationServiceStep.start(processId, 'Android');
  await confirmationServiceStep.complete(processId, 'Android');
  
  //Transaction confirmation
  await ibanStep.confirmTransaction('Android', transactionId, sessionId);
});
