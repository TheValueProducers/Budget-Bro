import { FinicityAuthenticationPort } from '../ports/FinicityAuthenticationPort';

export interface GenerateMastercardURLData {
  appKey: string;
  appToken: string;
  partnerId: string;
  customerId: string;
}

export type GenerateMastercardURLResult =
  | { success: true; link: string }
  | { success: false; error: string };

export class GenerateMastercardURL {
  constructor(private finicityPort: FinicityAuthenticationPort) {}

  async execute(data: GenerateMastercardURLData): Promise<GenerateMastercardURLResult> {
    try {
      const result = await this.finicityPort.generateConnectUrl(
        data.appKey,
        data.appToken,
        data.partnerId,
        data.customerId
      );
      return { success: true, link: result.link };
    } catch (error) {
      return { success: false, error: (error as Error).message };
    }
  }
}
