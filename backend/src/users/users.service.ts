import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from '../database/entities/user.entity';
import { UserRole } from '@yemekci/shared';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async findAll(): Promise<User[]> {
    return this.userRepository.find();
  }

  async findById(id: string): Promise<User> {
    const user = await this.userRepository.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.userRepository.findOne({
      where: { email },
      select: [
        'id',
        'email',
        'password',
        'firstName',
        'lastName',
        'role',
        'isActive',
      ],
    });
  }

  async create(userData: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    phone?: string;
    role?: UserRole;
  }): Promise<User> {
    const hashedPassword = await bcrypt.hash(userData.password, 10);

    const user = this.userRepository.create({
      ...userData,
      password: hashedPassword,
      role: userData.role || UserRole.CUSTOMER,
    });

    return this.userRepository.save(user);
  }

  async update(id: string, updateData: Partial<User>): Promise<User> {
    await this.findById(id);

    if (updateData.password) {
      updateData.password = await bcrypt.hash(updateData.password, 10);
    }

    await this.userRepository.update(id, updateData);
    return this.findById(id);
  }

  async delete(id: string): Promise<void> {
    const user = await this.findById(id);
    await this.userRepository.remove(user);
  }

  async updateLoyaltyPoints(
    userId: string,
    points: number,
  ): Promise<User> {
    const user = await this.findById(userId);
    user.loyaltyPoints += points;
    return this.userRepository.save(user);
  }

  async updateOrderStats(
    userId: string,
    orderValue: number,
  ): Promise<User> {
    const user = await this.findById(userId);

    const newTotal = user.totalOrders + 1;
    const newAverage =
      (user.averageOrderValue * user.totalOrders + orderValue) / newTotal;

    user.totalOrders = newTotal;
    user.averageOrderValue = newAverage;

    return this.userRepository.save(user);
  }

  async findCustomers(): Promise<User[]> {
    return this.userRepository.find({
      where: { role: UserRole.CUSTOMER },
    });
  }

  async findStaff(): Promise<User[]> {
    return this.userRepository.find({
      where: [
        { role: UserRole.WAITER },
        { role: UserRole.COOK },
        { role: UserRole.COURIER },
        { role: UserRole.MANAGER },
        { role: UserRole.ADMIN },
      ],
    });
  }
}
