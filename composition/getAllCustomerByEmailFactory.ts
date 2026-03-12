import { GetAllCustomerByEmail } from '@/core/usecases/GetAllCustomerByEmail';
import { MongooseUserRepository } from '@/infrastructure/repos/MongooseUserRepository';
import { MongooseTargetCustomerRepository } from '@/infrastructure/repos/MongooseTargetCustomerRepository';
import connectDB from '../infrastructure/db/mongoose';

export async function createGetAllCustomerByEmailUseCase() {
  await connectDB();
  const userRepository = new MongooseUserRepository();
  const targetCustomerRepository = new MongooseTargetCustomerRepository();
  return new GetAllCustomerByEmail(userRepository, targetCustomerRepository);
}
