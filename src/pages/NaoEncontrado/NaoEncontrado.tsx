import { useNavigate } from 'react-router-dom';
import { MapPinOff } from 'lucide-react';
import { Button } from '../../components/Button/Button';
import { caminhos } from '../../constantes/navegacao';
import { useAutenticacao } from '../../contexts/AutenticacaoContext';
import './NaoEncontrado.css';

/** Rota coringa: informa que a página não existe e oferece uma saída segura. */
export function NaoEncontrado() {
  const navigate = useNavigate();
  const { autenticado } = useAutenticacao();
  return (
    <main className="nao-encontrado">
      <section className="nao-encontrado__card">
        <MapPinOff size={48} aria-hidden />
        <p className="nao-encontrado__codigo">404</p>
        <h1>Página não encontrada</h1>
        <p>
          Este endereço não existe ou foi movido. Volte para continuar sua
          viagem.
        </p>
        <Button
          onClick={() =>
            navigate(autenticado ? caminhos.inicio : caminhos.login, {
              replace: true,
            })
          }
        >
          {autenticado ? 'Voltar ao início' : 'Ir para o login'}
        </Button>
      </section>
    </main>
  );
}
