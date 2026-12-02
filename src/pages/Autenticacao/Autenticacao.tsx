import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AutenticacaoLayout } from '../../layouts/AutenticacaoLayout/AutenticacaoLayout';
import { Button } from '../../components/Button/Button';
import { Alert } from '../../components/Alert/Alert';
import { caminhos } from '../../constantes/navegacao';
import { useAutenticacao } from '../../contexts/AutenticacaoContext';

/** A rota determina quais campos e qual operação de autenticação serão usados. */
type AutenticacaoProps = {
  modo: 'login' | 'cadastro';
};

/** Reutiliza a estrutura de autenticação sem duplicar os campos de e-mail e senha.
 * O contexto permanece responsável pela sessão e pela comunicação com o serviço.
 */
export function Autenticacao({ modo }: Readonly<AutenticacaoProps>) {
  const { entrar, cadastrar, entrando, mensagem } = useAutenticacao();
  const isCadastro = modo === 'cadastro';
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [cpf, setCpf] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmacao, setConfirmacao] = useState('');
  const [erro, setErro] = useState<string | null>(null);

  /** Valida os dados exclusivos do cadastro antes de solicitar a criação da conta.
   * Remove a formatação do CPF para preservar o contrato esperado pelo backend.
   */
  async function enviarCadastro() {
    if (senha !== confirmacao) {
      setErro('As senhas precisam ser iguais.');
      return;
    }

    const cpfLimpo = cpf.replace(/\D/g, '');
    if (cpfLimpo.length !== 11) {
      setErro('Informe um CPF com 11 dígitos.');
      return;
    }

    await cadastrar({
      nome: nome.trim(),
      email: email.trim(),
      cpf: cpfLimpo,
      senha,
    });
  }

  /** Centraliza a submissão, bloqueia envios repetidos e exibe falhas sem
   * transferir a responsabilidade da sessão para o formulário.
   */
  async function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (entrando) return;
    setErro(null);

    try {
      if (isCadastro) {
        await enviarCadastro();
      } else {
        await entrar(email.trim(), senha);
      }
    } catch (e) {
      setErro(
        e instanceof Error
          ? e.message
          : isCadastro
            ? 'Não foi possível cadastrar.'
            : 'Não foi possível entrar.'
      );
    }
  }

  const aviso = erro || (!isCadastro ? mensagem : null);
  const titulo = isCadastro ? 'Crie sua conta' : 'Bem-vindo de volta';
  const descricao = isCadastro
    ? 'Comece a organizar suas viagens com o Roamly.'
    : 'Entre na sua conta para continuar planejando sua viagem.';
  const textoBotao = isCadastro
    ? (entrando ? 'Cadastrando…' : 'Criar conta')
    : (entrando ? 'Entrando…' : 'Entrar');

  return (
    <AutenticacaoLayout titulo={titulo} descricao={descricao}>
      <form className="autenticacao-layout__formulario" onSubmit={enviar}>
        {aviso && <Alert variante="perigo">{aviso}</Alert>}

        {isCadastro && (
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
        )}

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

        {isCadastro && (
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
        )}

        <label className="autenticacao-layout__campo">
          {isCadastro ? 'Senha (mínimo de 8 caracteres)' : 'Senha'}
          <input
            className="autenticacao-layout__entrada"
            type="password"
            autoComplete={isCadastro ? 'new-password' : 'current-password'}
            required
            minLength={isCadastro ? 8 : undefined}
            maxLength={128}
            disabled={entrando}
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
          />
        </label>

        {isCadastro && (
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
        )}

        <Button type="submit" larguraTotal carregando={entrando}>
          {textoBotao}
        </Button>
      </form>

      <p className="autenticacao-layout__link">
        {isCadastro ? 'Já tem uma conta? ' : 'Ainda não tem uma conta? '}
        {entrando ? (
          <span>{isCadastro ? 'Entrar' : 'Cadastre-se'}</span>
        ) : (
          <Link to={isCadastro ? caminhos.login : caminhos.cadastro}>
            {isCadastro ? 'Entrar' : 'Cadastre-se'}
          </Link>
        )}
      </p>
    </AutenticacaoLayout>
  );
}
