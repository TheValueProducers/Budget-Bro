import { GenerateMastercardURL } from '@/core/usecases/GenerateMastercardURL';
import { FinicityAuthenticationClient } from '@/infrastructure/finicity/FinicityAuthenticationClient';

export function createGenerateMastercardURLUseCase() {
  const client = new FinicityAuthenticationClient();
  return new GenerateMastercardURL(client);
}
