import { AddTestCustomer } from '@/core/usecases/AddTestCustomer';
import { FinicityAuthenticationClient } from '@/infrastructure/finicity/FinicityAuthenticationClient';
import { MongooseUserRepository } from '@/infrastructure/repos/MongooseUserRepository';
import { MongooseTargetCustomerRepository } from '@/infrastructure/repos/MongooseTargetCustomerRepository';
import connectDB from "../infrastructure/db/mongoose";


export async function createAddTestCustomerUseCase() {
  await connectDB()
  const client = new FinicityAuthenticationClient();
  const userRepository = new MongooseUserRepository();
  const targetCustomerRepository = new MongooseTargetCustomerRepository();
  return new AddTestCustomer(client, userRepository, targetCustomerRepository);
}