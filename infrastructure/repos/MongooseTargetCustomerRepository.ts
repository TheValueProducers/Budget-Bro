import {
  TargetCustomerRepository,
  CreateTargetCustomerDTO,
  TargetCustomer,
} from "@/core/ports/TargetCustomerRepository";
import { TestCustomer } from "@/models/testCustomer";

export class MongooseTargetCustomerRepository implements TargetCustomerRepository {
  async create(data: CreateTargetCustomerDTO): Promise<void> {
    await TestCustomer.create({
      userId: data.userId,
      customerId: data.customerId,
      appKey: data.appKey,
      appToken: data.appToken,
      username: data.username,
    });
  }

  async findByUserId(userId: string): Promise<TargetCustomer[]> {
    const docs = await TestCustomer.find({ userId }).lean();
    return docs.map((doc) => ({
      userId: doc.userId.toString(),
      customerId: doc.customerId,
      appKey: doc.appKey,
      appToken: doc.appToken,
      username: doc.username,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    }));
  }
}