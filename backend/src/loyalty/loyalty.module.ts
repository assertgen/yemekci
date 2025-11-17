import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LoyaltyReward } from '../database/entities/loyalty-reward.entity';

@Module({
  imports: [TypeOrmModule.forFeature([LoyaltyReward])],
  controllers: [],
  providers: [],
  exports: [],
})
export class LoyaltyModule {}
