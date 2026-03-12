import { FinicityAuthenticationPort } from '../ports/FinicityAuthenticationPort';

export interface AuthenticatePartnerData {
  partnerId: string;
  partnerSecret: string;
  appKey: string;
}

export type AuthenticatePartnerResult =
  | { success: true; token: string }
  | { success: false; error: string };

export class AuthenticatePartner {
  constructor(private finicityPort: FinicityAuthenticationPort) {}

  async execute(data: AuthenticatePartnerData): Promise<AuthenticatePartnerResult> {
    try {
      const result = await this.finicityPort.authenticate(data.partnerId, data.partnerSecret, data.appKey);
      return { success: true, token: result.token };
    } catch (error) {
      return { success: false, error: (error as Error).message };
    }
  }
}