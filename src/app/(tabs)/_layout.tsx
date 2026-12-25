import { Redirect } from 'expo-router';
import { useAuth } from '@/features/autenticacao/AuthContext';
import { Navegacao } from '@/features/navegacao/Navegacao';

export default function LayoutAbas() {
  const { sessao } = useAuth();
  if (!sessao) return <Redirect href="/" />;
  return <Navegacao />;
}
