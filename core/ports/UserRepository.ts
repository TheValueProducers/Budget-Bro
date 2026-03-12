import { User } from "../entities/User";

export interface CreateUserDTO {
  email: string;
  password: string;
  notification: boolean;
  token?: string | null;
  isVerified?: boolean;
}

export interface UserRepository {
  findByEmail(email: string): Promise<User | null>;
  create(data: CreateUserDTO): Promise<User>;
  findByToken(token: string): Promise<User | null>;
  save(user: User): Promise<void>;
}
