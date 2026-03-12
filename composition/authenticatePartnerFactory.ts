import { AuthenticatePartner } from '@/core/usecases/AuthenticatePartner';
import { FinicityAuthenticationClient } from '@/infrastructure/finicity/FinicityAuthenticationClient';

export function createAuthenticatePartnerUseCase() {
  const client = new FinicityAuthenticationClient();
  return new AuthenticatePartner(client);
}