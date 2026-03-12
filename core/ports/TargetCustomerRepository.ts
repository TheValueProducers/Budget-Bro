export interface CreateTargetCustomerDTO {
  userId: string;
  customerId: string;
  appKey: string;
  appToken: string;
  username: string;
}

export interface TargetCustomer {
  userId: string;
  customerId: string;
  appKey: string;
  appToken: string;
  username: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface TargetCustomerRepository {
  create(data: CreateTargetCustomerDTO): Promise<void>;
  findByUserId(userId: string): Promise<TargetCustomer[]>;
}