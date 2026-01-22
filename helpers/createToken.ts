import { APILogger } from "../utils/logger";
import { RequestHandler } from "../utils/request-handler";
import { config } from "../api-test.config";
import { request } from "@playwright/test";


export async function createToken() {
    const context = await request.newContext({ ignoreHTTPSErrors: true })
    const logger = new APILogger()
    const api = new RequestHandler(context, config.authServiceUrl, logger)

    try {
        const tokenResponse = await api
            .path('/authentication/api/generate-token')
            .body({ customerId: parseInt(config.authServiceCustomerId) })
            .postRequest(200)
        return 'Bearer ' + tokenResponse.access_token
    } catch (error: any) {
        Error.captureStackTrace(error, createToken)
        throw error
    } finally {
       await context.dispose()
    }
}