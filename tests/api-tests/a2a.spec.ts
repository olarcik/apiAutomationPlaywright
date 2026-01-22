import { test } from '../../utils/fixtures';
import { A2ASteps } from '../../steps/a2a-steps';

test('@a2a - Base flow transaction', async ({ api }) => {
  const a2aStep = new A2ASteps(api);
 
  //Session initialization
  const sessionId = await a2aStep.initSession('Android');
  //Transaction initialization
  const { processId, transactionId } = await a2aStep.initTransaction('Android', sessionId);
  //Transaction confirmation
  await a2aStep.confirmTransaction('Android', transactionId, sessionId);
});
