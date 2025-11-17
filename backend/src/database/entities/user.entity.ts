import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { UserRole } from '@yemekci/shared';
import { Order } from './order.entity';
import { PushSubscription } from './push-subscription.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;

  @Column({ nullable: true })
  phone: string;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({ select: false })
  password: string;

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.CUSTOMER,
  })
  role: UserRole;

  @Column({ default: true })
  isActive: boolean;

  // Customer specific fields
  @Column({ type: 'int', default: 0 })
  loyaltyPoints: number;

  @Column({ type: 'int', default: 0 })
  totalOrders: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  averageOrderValue: number;

  // Staff specific fields
  @Column({ nullable: true, unique: true })
  employeeId: string;

  @Column({ nullable: true, unique: true })
  usbKeyId: string;

  // Preferred delivery address (stored as JSON)
  @Column({ type: 'jsonb', nullable: true })
  preferredDeliveryAddress: {
    street: string;
    city: string;
    postalCode: string;
    country: string;
    apartmentNumber?: string;
    floor?: string;
    notes?: string;
  };

  @OneToMany(() => Order, (order) => order.customer)
  orders: Order[];

  @OneToMany(() => Order, (order) => order.waiter)
  waiteredOrders: Order[];

  @OneToMany(() => Order, (order) => order.courier)
  deliveredOrders: Order[];

  @OneToMany(() => PushSubscription, (subscription) => subscription.user)
  pushSubscriptions: PushSubscription[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
