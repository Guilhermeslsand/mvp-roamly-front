import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AutenticacaoLayout } from '../../layouts/AutenticacaoLayout/AutenticacaoLayout';
import { Button } from '../../components/Button/Button';
import { Alert } from '../../components/Alert/Alert';
import { caminhos } from '../../constantes/navegacao';
import { useAutenticacao } from '../../contexts/AutenticacaoContext';

export function Login() {
  const { entrar, entrando, mensagem } = useAutenticacao();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState<string | null>(null);

  async function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (entrando) return;
    setErro(null);
    try {
      await entrar(email.trim(), senha);
    } catch (e) {
      setErro(e instanceof Error ? e.message : 'Não foi possível entrar.');
    }
  }

  return (
    <AutenticacaoLayout
      titulo="Bem-vindo de volta"
      descricao="Entre na sua conta para continuar planejando sua viagem."
    >
      <form className="autenticacao-layout__formulario" onSubmit={enviar}>
        {(erro || mensagem) && (
          <Alert variante="perigo">{erro || mensagem}</Alert>
        )}
        <label className="autenticacao-layout__campo">
          E-mail
          <input
            className="autenticacao-layout__entrada"
            type="email"
            autoComplete="email"
            required
            value={email}
            disabled={entrando}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <label className="autenticacao-layout__campo">
          Senha
          <input
            className="autenticacao-layout__entrada"
            type="password"
            autoComplete="current-password"
            required
            maxLength={128}
            value={senha}
            disabled={entrando}
            onChange={(e) => setSenha(e.target.value)}
          />
        </label>
        <Button type="submit" larguraTotal carregando={entrando}>
          {entrando ? 'Entrando…' : 'Entrar'}
        </Button>
      </form>
      <p className="autenticacao-layout__link">
        Ainda não tem uma conta? <Link to={caminhos.cadastro}>Cadastre-se</Link>
      </p>
    </AutenticacaoLayout>
  );
}
