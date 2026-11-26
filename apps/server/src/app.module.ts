import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { BattleModule } from './battle/battle.module.js';
import { APP_FILTER } from '@nestjs/core';
import { GameExceptionFilter } from './common/filters/game-exception.filter.js';

@Module({
  imports: [BattleModule],
  controllers: [AppController],
  providers: [AppService, { provide: APP_FILTER, useClass: GameExceptionFilter }],
})
export class AppModule {}
