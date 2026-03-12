export interface FinicityAuthenticationPort {
  authenticate(partnerId: string, partnerSecret: string, appKey: string): Promise<{ token: string }>;
  addTestCustomer(appKey: string, appToken: string, username: string): Promise<{ id: string; username: string }>;
  generateConnectUrl(appKey: string, appToken: string, partnerId: string, customerId: string): Promise<{ link: string }>;
}