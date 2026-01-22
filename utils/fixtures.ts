import { test as base, TestInfo } from '@playwright/test';
import { RequestHandler } from './request-handler';
import { APILogger } from './logger';
import { setCustomExpectLogger } from './custom-expect';
import { config } from '../api-test.config';
import { createToken } from '../helpers/createToken';

//Map of services
const serviceMap = new Map<string, string>([
  ['@iban', config.ibanServiceUrl],
  ['@a2a', config.a2aServiceUrl],
]);

// Select baseUrl by tag
function selectBaseUrl(tags: string[]): string {
  const tag = tags.find(t => serviceMap.has(t));
  if (!tag) {
    console.warn('⚠️ Base URL not found for tags:', tags, '\nUsing default config.apiUrl');
  }
  return tag ? serviceMap.get(tag)! : config.apiUrl;
}

// Fixtures
export type TestOptions = {
  api: RequestHandler;
  config: typeof config;
};

export type WorkerFixture = {
  authToken: string;
};

// Base fixture
export const test = base.extend<TestOptions, WorkerFixture>({
  //Token generation
  authToken: [async ({}, use) => {
    const authToken = await createToken();
    await use(authToken);
  }, { scope: 'worker' }],

  // Context with dynamic baseUrl
  api: async ({ playwright, authToken }, use, testInfo: TestInfo) => {
    const logger = new APILogger();
    setCustomExpectLogger(logger);

    //Find tags
    const tags = testInfo.title.match(/@\w+/g) || [];
    const baseURL = selectBaseUrl(tags);

    const requestContext = await playwright.request.newContext({
      baseURL,
      ignoreHTTPSErrors: true, //ignore certification
      extraHTTPHeaders: {
        Authorization: authToken,
        'Content-Type': 'application/json',
      },
    });

    //Create request handler
    const requestHandler = new RequestHandler(requestContext, baseURL, logger, authToken);
    await use(requestHandler);

    //Close context
    await requestContext.dispose();
  },

  config: async ({}, use) => {
    await use(config);
  },
});