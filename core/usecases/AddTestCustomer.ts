import { FinicityAuthenticationPort } from '../ports/FinicityAuthenticationPort';
import { TargetCustomerRepository } from '../ports/TargetCustomerRepository';
import { UserRepository } from '../ports/UserRepository';

export interface AddTestCustomerData {
  appKey: string;
  appToken: string;
  username: string;
}

export type AddTestCustomerResult =
  | { success: true; customer: { id: string; username: string } }
  | { success: false; error: string };

export class AddTestCustomer {
  constructor(
    private finicityPort: FinicityAuthenticationPort,
    private userRepository: UserRepository,
    private targetCustomerRepository: TargetCustomerRepository
  ) {}

  async execute(data: AddTestCustomerData, email: string): Promise<AddTestCustomerResult> {
    try {
      const result = await this.finicityPort.addTestCustomer(
          data.appKey,
          data.appToken,
          data.username
        )
   

      const user = await this.userRepository.findByEmail(email);
      if (!user || !user._id) {
        throw new Error('User not found');
      }

      await this.targetCustomerRepository.create({
        userId: user._id,
        customerId: result.id,
        appKey: data.appKey,
        appToken: data.appToken,
        username: data.username,
      });

      return { success: true, customer: result };
    } catch (error) {
      return { success: false, error: (error as Error).message };
    }
  }
}