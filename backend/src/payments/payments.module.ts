import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Payment } from '../database/entities/payment.entity';
import { SplitPayment } from '../database/entities/split-payment.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Payment, SplitPayment])],
  controllers: [],
  providers: [],
  exports: [],
})
export class PaymentsModule {}
