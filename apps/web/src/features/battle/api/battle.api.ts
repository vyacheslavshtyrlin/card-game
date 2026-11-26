import type {
  BattleView,
  DiscardCardsRequest,
  PlayCardsRequest,
  PlayCardsResponse,
} from "@game/protocol";

import type { PreviewCardsRequest, PreviewCardsResponse } from "@game/protocol";

import { apiClient } from "@/shared/api/api-client";

export const battleApi = {
  create(): Promise<BattleView> {
    return apiClient<BattleView>("/battles", {
      method: "POST",
    });
  },

  findById(id: string): Promise<BattleView> {
    return apiClient<BattleView>(`/battles/${id}`);
  },

  playCards(id: string, data: PlayCardsRequest): Promise<PlayCardsResponse> {
    return apiClient<PlayCardsResponse>(`/battles/${id}/play`, {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  endTurn(id: string): Promise<BattleView> {
    return apiClient<BattleView>(`/battles/${id}/end-turn`, {
      method: "POST",
    });
  },

  remove(id: string): Promise<void> {
    return apiClient<void>(`/battles/${id}`, {
      method: "DELETE",
    });
  },

  discardCards(id: string, data: DiscardCardsRequest): Promise<BattleView> {
    return apiClient<BattleView>(`/battles/${id}/discard`, {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  previewCards(
    id: string,
    data: PreviewCardsRequest,
    signal?: AbortSignal,
  ): Promise<PreviewCardsResponse> {
    return apiClient<PreviewCardsResponse>(`/battles/${id}/preview`, {
      method: "POST",
      body: JSON.stringify(data),
      signal,
    });
  },
};
