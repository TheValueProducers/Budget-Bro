import { UserRepository } from '../ports/UserRepository';
import { TargetCustomerRepository, TargetCustomer } from '../ports/TargetCustomerRepository';

export type GetAllCustomerByEmailResult =
  | { success: true; customers: TargetCustomer[] }
  | { success: false; error: string };

export class GetAllCustomerByEmail {
  constructor(
    private userRepository: UserRepository,
    private targetCustomerRepository: TargetCustomerRepository
  ) {}

  async execute(email: string): Promise<GetAllCustomerByEmailResult> {
    try {
      const user = await this.userRepository.findByEmail(email);
      if (!user || !user._id) {
        throw new Error('User not found');
      }

      const customers = await this.targetCustomerRepository.findByUserId(user._id);
      return { success: true, customers };
    } catch (error) {
      return { success: false, error: (error as Error).message };
    }
  }
}
