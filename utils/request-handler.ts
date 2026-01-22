import { APIRequestContext } from "@playwright/test";
import { APILogger } from "./logger";
import { test } from "@playwright/test";
import { config } from '../api-test.config';

export class RequestHandler {
  private request: APIRequestContext;
  private logger: APILogger;
  private baseUrl: string | undefined;
  private defaultBaseUrl: string;
  private apiPath = "";
  private queryParams: object = {};
  private apiHeaders: Record<string, string> = {};
  private apiBody: object = {};
  private defaultAuthToken: string;
  private clearAuthFlag = false;

  constructor(request: APIRequestContext, apiBaseUrl: string, logger: APILogger, authToken: string = "") {
    this.request = request;
    this.defaultBaseUrl = apiBaseUrl;
    this.logger = logger;
    this.defaultAuthToken = authToken;
  }

  url(url: string) {
    this.baseUrl = url;
    return this;
  }

  path(path: string) {
    this.apiPath = path;
    return this;
  }

  params(params: object) {
    this.queryParams = params;
    return this;
  }

  headers(headers: Record<string, string>) {
    this.apiHeaders = headers;
    return this;
  }

  body(body: object) {
    this.apiBody = body;
    return this;
  }

  clearAuth() {
    this.clearAuthFlag = true;
    return this;
  }

   // Starting confirmation
  confirmationStart(processId: string) {
    this.baseUrl = `${config.confirmationServiceUrl}/confirmation/api/${processId}/otp/start`;
    return this;
  }

  // Completing confirmation
  confirmationComplete(processId: string) {
    this.baseUrl = `${config.confirmationServiceUrl}/confirmation/api/${processId}/otp/complete`;
    return this;
  }

  // GET
  async getRequest(statusCode: number) {
    const url = this.getUrl();
    let responseJSON: any;

    await test.step(`GET request to: ${url}`, async () => {
      this.logger.logRequest("GET", url, this.getHeaders());

      const response = await this.request.get(url, { headers: this.getHeaders() });
      this.cleanuptFields();

      const actualStatus = response.status();
      responseJSON = await this.logAndParseResponse("GET", response, actualStatus);

      this.statusCodeValidator(actualStatus, statusCode, this.getRequest);
    });

    return responseJSON;
  }

  // POST
  async postRequest(statusCode: number) {
    const url = this.getUrl();
    let responseJSON: any;

    await test.step(`POST request to: ${url}`, async () => {
      this.logger.logRequest("POST", url, this.getHeaders(), this.apiBody);

      const response = await this.request.post(url, {
        headers: this.getHeaders(),
        data: this.apiBody,
      });
      this.cleanuptFields();

      const actualStatus = response.status();
      responseJSON = await this.logAndParseResponse("POST", response, actualStatus);

      this.statusCodeValidator(actualStatus, statusCode, this.postRequest);
    });

    return responseJSON;
  }

  // PUT
  async putRequest(statusCode: number) {
    const url = this.getUrl();
    let responseJSON: any;

    await test.step(`PUT request to: ${url}`, async () => {
      this.logger.logRequest("PUT", url, this.getHeaders(), this.apiBody);

      const response = await this.request.put(url, {
        headers: this.getHeaders(),
        data: this.apiBody,
      });
      this.cleanuptFields();

      const actualStatus = response.status();
      responseJSON = await this.logAndParseResponse("PUT", response, actualStatus);

      this.statusCodeValidator(actualStatus, statusCode, this.putRequest);
    });

    return responseJSON;
  }

  // DELETE
  async deleteRequest(statusCode: number) {
    const url = this.getUrl();

    await test.step(`DELETE request to: ${url}`, async () => {
      this.logger.logRequest("DELETE", url, this.getHeaders());

      const response = await this.request.delete(url, { headers: this.getHeaders() });
      this.cleanuptFields();

      const actualStatus = response.status();
      await this.logAndParseResponse("DELETE", response, actualStatus);

      this.statusCodeValidator(actualStatus, statusCode, this.deleteRequest);
    });
  }

  // Log and parse response body
  private async logAndParseResponse(method: string, response: any, status: number) {
    const rawText = await response.text();
    let parsedBody: any;

    try {
      parsedBody = rawText ? JSON.parse(rawText) : {};
    } catch {
      parsedBody = { raw: rawText };
    }

    this.logger.logResponse(status, parsedBody);
    return parsedBody;
  }

  private getUrl() {
    const url = new URL(`${this.baseUrl ?? this.defaultBaseUrl}${this.apiPath}`);
    for (const [key, value] of Object.entries(this.queryParams)) {
      url.searchParams.append(key, value);
    }
    return url.toString();
  }

  private statusCodeValidator(actualStatus: number, expectedStatus: number, callingMethod: Function) {
    if (actualStatus !== expectedStatus) {
      const logs = this.logger.getRecentLogs();
      const error = new Error(`Expected status ${expectedStatus} but got ${actualStatus}\n\nRecent API Activity:\n${logs}`);
      Error.captureStackTrace(error, callingMethod);
      throw error;
    }
  }

  private getHeaders() {
    if (!this.clearAuthFlag) {
      this.apiHeaders["Authorization"] = this.apiHeaders["Authorization"] || this.defaultAuthToken;
    }
    return this.apiHeaders;
  }

  private cleanuptFields() {
    this.apiBody = {};
    this.apiHeaders = {};
    this.baseUrl = undefined;
    this.apiPath = "";
    this.queryParams = {};
    this.clearAuthFlag = false;
  }
}
