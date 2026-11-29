import { BaseRepository } from '../../../base/domain/repositories/base.repository';
import { User } from '../value-objects/user';

export interface UserRepositoryInterface extends BaseRepository<User> {
  findByEmail(email: string): Promise<User | null>;
  findByUsername(username: string): Promise<User | null>;
  findActiveUsers(): Promise<User[]>;
}
