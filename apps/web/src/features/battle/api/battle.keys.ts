export const battleKeys = {
  all: ['battle'] as const,

  detail: (id: string) =>
    [...battleKeys.all, id] as const,

  previews: (id: string) =>
    [...battleKeys.detail(id), 'preview'] as const,

  preview: (id: string, cardIds: readonly string[]) =>
    [...battleKeys.previews(id), cardIds] as const,
};