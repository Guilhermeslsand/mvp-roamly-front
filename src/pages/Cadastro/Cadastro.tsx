import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AutenticacaoLayout } from '../../layouts/AutenticacaoLayout/AutenticacaoLayout';
import { Button } from '../../components/Button/Button';
import { Alert } from '../../components/Alert/Alert';
import { caminhos } from '../../constantes/navegacao';
import { useAutenticacao } from '../../contexts/AutenticacaoContext';

export function Cadastro() {
  const { cadastrar, entrando } = useAutenticacao();
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [cpf, setCpf] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmacao, setConfirmacao] = useState('');
  const [erro, setErro] = useState<string | null>(null);

  async function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (entrando) return;
    setErro(null);
    if (senha !== confirmacao) {
      setErro('As senhas precisam ser iguais.');
      return;
    }
    const cpfLimpo = cpf.replace(/\D/g, '');
    if (cpfLimpo.length !== 11) {
      setErro('Informe um CPF com 11 dígitos.');
      return;
    }
    try {
      await cadastrar({
        nome: nome.trim(),
        email: email.trim(),
        cpf: cpfLimpo,
        senha,
      });
    } catch (e) {
      setErro(e instanceof Error ? e.message : 'Não foi possível cadastrar.');
    }
  }

  return (
    <AutenticacaoLayout
      titulo="Crie sua conta"
      descricao="Comece a organizar suas viagens com o Roamly."
    >
      <form className="autenticacao-layout__formulario" onSubmit={enviar}>
        {erro && <Alert variante="perigo">{erro}</Alert>}
        <label className="autenticacao-layout__campo">
          Nome completo
          <input
            className="autenticacao-layout__entrada"
            autoComplete="name"
            required
            minLength={2}
            maxLength={150}
            disabled={entrando}
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
        </label>
        <label className="autenticacao-layout__campo">
          E-mail
          <input
            className="autenticacao-layout__entrada"
            type="email"
            autoComplete="email"
            required
            disabled={entrando}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <label className="autenticacao-layout__campo">
          CPF
          <input
            className="autenticacao-layout__entrada"
            inputMode="numeric"
            placeholder="000.000.000-00"
            required
            maxLength={18}
            disabled={entrando}
            value={cpf}
            onChange={(e) => setCpf(e.target.value)}
          />
        </label>
        <label className="autenticacao-layout__campo">
          Senha (mínimo de 8 caracteres)
          <input
            className="autenticacao-layout__entrada"
            type="password"
            autoComplete="new-password"
            required
            minLength={8}
            maxLength={128}
            disabled={entrando}
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
          />
        </label>
        <label className="autenticacao-layout__campo">
          Confirmar senha
          <input
            className="autenticacao-layout__entrada"
            type="password"
            autoComplete="new-password"
            required
            minLength={8}
            maxLength={128}
            disabled={entrando}
            value={confirmacao}
            onChange={(e) => setConfirmacao(e.target.value)}
          />
        </label>
        <Button type="submit" larguraTotal carregando={entrando}>
          {entrando ? 'Cadastrando…' : 'Criar conta'}
        </Button>
      </form>
      <p className="autenticacao-layout__link">
        Já tem uma conta? <Link to={caminhos.login}>Entrar</Link>
      </p>
    </AutenticacaoLayout>
  );
}
