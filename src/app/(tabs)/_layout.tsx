import { ProvedorAgenda } from '@/features/agenda/AgendaContext';
import { Navegacao } from '@/features/navegacao/Navegacao';

export default function LayoutAbas() {
  return (
    <ProvedorAgenda>
      <Navegacao />
    </ProvedorAgenda>
  );
}
