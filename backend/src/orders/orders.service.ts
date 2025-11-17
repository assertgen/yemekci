import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from '../database/entities/order.entity';
import { OrderItem } from '../database/entities/order-item.entity';
import { OrderStatus, DEFAULT_TAX_RATE } from '@yemekci/shared';
import { ProductsService } from '../products/products.service';
import { UsersService } from '../users/users.service';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,
    @InjectRepository(OrderItem)
    private readonly orderItemRepository: Repository<OrderItem>,
    private readonly productsService: ProductsService,
    private readonly usersService: UsersService,
  ) {}

  async findAll(): Promise<Order[]> {
    return this.orderRepository.find({
      relations: ['items', 'items.product', 'customer'],
    });
  }

  async findById(id: string): Promise<Order> {
    const order = await this.orderRepository.findOne({
      where: { id },
      relations: ['items', 'items.product', 'customer', 'waiter', 'courier'],
    });

    if (!order) {
      throw new NotFoundException(`Order with ID ${id} not found`);
    }

    return order;
  }

  async create(orderData: any): Promise<Order> {
    let subtotal = 0;
    const items = [];

    for (const item of orderData.items) {
      const product = await this.productsService.findById(item.productId);
      const itemTotal = product.price * item.quantity;
      subtotal += itemTotal;

      items.push({
        productId: product.id,
        quantity: item.quantity,
        unitPrice: product.price,
        totalPrice: itemTotal,
        notes: item.notes,
      });

      await this.productsService.decreaseStock(product.id, item.quantity);
    }

    const tax = subtotal * DEFAULT_TAX_RATE;
    const total = subtotal + tax + (orderData.deliveryFee || 0);

    const order = this.orderRepository.create({
      ...orderData,
      orderNumber: `ORD-${Date.now()}`,
      subtotal,
      tax,
      total,
      items,
      status: OrderStatus.PENDING,
    });

    const savedOrder = await this.orderRepository.save(order);

    if (orderData.customerId) {
      await this.usersService.updateOrderStats(orderData.customerId, total);
    }

    return this.findById(savedOrder.id);
  }

  async updateStatus(id: string, status: OrderStatus): Promise<Order> {
    const order = await this.findById(id);
    order.status = status;

    if (status === OrderStatus.DELIVERED) {
      order.actualDeliveryTime = new Date();
    }

    await this.orderRepository.save(order);
    return this.findById(id);
  }

  async findByCustomerId(customerId: string): Promise<Order[]> {
    return this.orderRepository.find({
      where: { customerId },
      relations: ['items', 'items.product'],
      order: { createdAt: 'DESC' },
    });
  }
}
