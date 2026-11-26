import {
  Catch,
  HttpStatus,
  type ArgumentsHost,
  type ExceptionFilter,
} from '@nestjs/common';

import type { Response } from 'express';

import { GameError, GameErrorCode } from '@game/engine';

const ERROR_STATUS_MAP: Record<GameErrorCode, number> = {
  [GameErrorCode.BattleFinished]: HttpStatus.CONFLICT,
  [GameErrorCode.NotYourTurn]: HttpStatus.CONFLICT,
  [GameErrorCode.NoPlaysRemaining]: HttpStatus.CONFLICT,
  [GameErrorCode.InvalidCardCount]: HttpStatus.BAD_REQUEST,
  [GameErrorCode.CardNotFound]: HttpStatus.CONFLICT,
  [GameErrorCode.DuplicateCards]: HttpStatus.BAD_REQUEST,
  [GameErrorCode.CombatantDead]: HttpStatus.CONFLICT,
  [GameErrorCode.NoDiscardsRemaining]: HttpStatus.CONFLICT,
};

@Catch(GameError)
export class GameExceptionFilter implements ExceptionFilter<GameError> {
  catch(exception: GameError, host: ArgumentsHost): void {
    const response = host.switchToHttp().getResponse<Response>();

    const status = ERROR_STATUS_MAP[exception.code];

    response.status(status).json({
      statusCode: status,
      code: exception.code,
      message: exception.message,
    });
  }
}
