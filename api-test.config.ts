import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '.env') });

const env = process.env.TEST_ENV || 'qa';
console.log('Test environment is:', env);

const config = {
  apiUrl: '',
// default values
  authServiceUrl: '',
  authServiceCustomerId: '',
  ibanServiceUrl: '',
  sepaServiceUrl: '',
  confirmationServiceUrl: '',
  a2aServiceUrl: ''
};

// if QA env
if (env === 'qa') {
  config.authServiceUrl = process.env.AUTH_SERVICE_URL as string;
  config.authServiceCustomerId = process.env.AUTH_SERVICE_CUSTOMER_ID as string;
  config.ibanServiceUrl = process.env.IBAN_SERVICE_URL as string;
  config.confirmationServiceUrl = process.env.CONFIRMATION_SERVICE_URL as string;
  config.a2aServiceUrl = process.env.A2A_SERVICE_URL as string;
}

// can add Prod env
// if (env === 'prod') {
//   config.authServiceUrl = process.env.PROD_AUTH_SERVICE_URL as string;
//   ...
// }

export { config };
