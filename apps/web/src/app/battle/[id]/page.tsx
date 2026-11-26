import { BattleScreen } from '@/features/battle/components/battle-screen';

interface BattlePageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function BattlePage({
  params,
}: BattlePageProps) {
  const { id } = await params;

  return <BattleScreen battleId={id} />;
}