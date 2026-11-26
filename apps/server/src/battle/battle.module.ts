import { Module } from '@nestjs/common';

import { BattleFactory } from './battle.factory.js';
import { BattleService } from './battle.service.js';
import { BattleController } from './battle.controller.js';

@Module({
  controllers: [BattleController],
  providers: [BattleFactory, BattleService],
})
export class BattleModule {}
