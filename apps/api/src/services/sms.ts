import { SmsClient, SmsGatewayError } from "impala-sms";

const smsService = new SmsClient();

export { smsService, SmsGatewayError };
