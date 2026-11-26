import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";

import { useDebounce } from "@/shared/lib/hooks/use-debounce";

import { battleApi } from "../api/battle.api";
import { battleKeys } from "../api/battle.keys";

export function usePreviewCards(
  battleId: string,
  cardIds: readonly string[],
  enabled: boolean,
) {
  const debouncedIds = useDebounce(cardIds, 150);

  const sortedIds = useMemo(() => [...debouncedIds].sort(), [debouncedIds]);

  const isDebouncing = cardIds !== debouncedIds;

  const query = useQuery({
    queryKey: battleKeys.preview(battleId, sortedIds),

    queryFn: ({ signal }) =>
      battleApi.previewCards(battleId, { cardIds: sortedIds }, signal),

    enabled:
      enabled && !isDebouncing && sortedIds.length > 0 && sortedIds.length <= 5,

    staleTime: 0,
    gcTime: 0,
    retry: false,
  });

  return {
    ...query,
    preview:
      enabled && !isDebouncing && !query.isError ? query.data : undefined,
    isDebouncing,
  };
}
