import UserModel from "../models/UserModel";
import { UserRepository, CreateUserDTO } from "@/core/ports/UserRepository";
import { User } from "@/core/entities/User";

export class MongooseUserRepository implements UserRepository {
  async findByEmail(email: string) {
    const doc = await UserModel.findOne({ email }).lean();
    if (!doc) return null;
    return new User({
      _id: doc._id?.toString(),
      email: doc.email,
      hashedPassword: doc.password,
      notification: doc.notification,
      token: doc.token,
      isVerified: doc.isVerified,
      googleId: doc.googleId,
      provider: doc.provider,
    });
  }

  async create(data: CreateUserDTO) {
    const created = await UserModel.create({
      email: data.email,
      password: data.password,
      notification: data.notification,
      token: data.token,
      isVerified: data.isVerified ?? false,
    });

    return new User({
      _id: created._id?.toString(),
      email: created.email,
      hashedPassword: created.password,
      notification: created.notification,
      token: created.token,
      isVerified: created.isVerified,
    });
  }

  async findByToken(token: string) {
    const doc = await UserModel.findOne({ token }).lean();
    if (!doc) return null;

    return new User({
      _id: doc._id?.toString(),
      email: doc.email,
      hashedPassword: doc.password,
      notification: doc.notification,
      token: doc.token ?? null,
      isVerified: doc.isVerified,
      googleId: doc.googleId,
      provider: doc.provider,
    });
  }

  async save(user: User) {
    await UserModel.updateOne(
      { email: user.email },
      {
        isVerified: user.isVerified,
        token: user.token,
      }
    );
  }
}
