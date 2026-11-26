import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Body,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';

import {
  playCardsSchema,
  type BattleView,
  type PlayCardsRequest,
  type PlayCardsResponse,
  discardCardsSchema,
  type DiscardCardsRequest,
} from '@game/protocol';

import {
  previewCardsSchema,
  type PreviewCardsRequest,
  type PreviewCardsResponse,
} from '@game/protocol';

import { BattleService } from './battle.service.js';
import { BattleMapper } from './battle.mapper.js';

import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';

@Controller('battles')
export class BattleController {
  constructor(private readonly battleService: BattleService) {}

  @Post()
  create(): BattleView {
    const session = this.battleService.create();

    return BattleMapper.toBattleView(session);
  }

  @Get(':id')
  findById(@Param('id') id: string): BattleView {
    const session = this.battleService.findById(id);

    return BattleMapper.toBattleView(session);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string): void {
    this.battleService.remove(id);
  }

  @Post(':id/play')
  @HttpCode(HttpStatus.OK)
  playCards(
    @Param('id') id: string,
    @Body(new ZodValidationPipe(playCardsSchema))
    body: PlayCardsRequest,
  ): PlayCardsResponse {
    const score = this.battleService.playCards(id, body.cardIds);
    const session = this.battleService.findById(id);

    return {
      battle: BattleMapper.toBattleView(session),
      score,
    };
  }

  @Post(':id/end-turn')
  @HttpCode(HttpStatus.OK)
  endTurn(@Param('id') id: string): BattleView {
    this.battleService.endTurn(id);

    const session = this.battleService.findById(id);

    return BattleMapper.toBattleView(session);
  }

  @Post(':id/discard')
  @HttpCode(HttpStatus.OK)
  discardCards(
    @Param('id') id: string,
    @Body(new ZodValidationPipe(discardCardsSchema))
    body: DiscardCardsRequest,
  ): BattleView {
    this.battleService.discardCards(id, body.cardIds);

    const session = this.battleService.findById(id);

    return BattleMapper.toBattleView(session);
  }

  @Post(':id/preview')
  @HttpCode(HttpStatus.OK)
  previewCards(
    @Param('id') id: string,
    @Body(new ZodValidationPipe(previewCardsSchema))
    body: PreviewCardsRequest,
  ): PreviewCardsResponse {
    const preview = this.battleService.previewCards(id, body.cardIds);

    return BattleMapper.toPreviewView(preview);
  }
}
