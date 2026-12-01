import { Formulario, FormularioAcoes } from '../../components/Formulario';
import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Alert } from '../../components/Alert/Alert';
import { Avatar } from '../../components/Avatar/Avatar';
import { Button } from '../../components/Button/Button';
import { CabecalhoPagina } from '../../components/CabecalhoPagina/CabecalhoPagina';
import { Campo } from '../../components/Field';
import { Card } from '../../components/Card/Card';
import { Carregamento } from '../../components/Carregamento/Carregamento';
import { servicos } from '../../services';
import type { Perfil } from '../../types/viagem';
import { useOutletContext } from 'react-router-dom';
import type { LayoutOutletContext } from '../../layouts/LayoutPrincipal/LayoutPrincipal';
import { useAutenticacao } from '../../contexts/AutenticacaoContext';
import './MinhaConta.css';

export function MinhaConta() {
  const { sair, entrando, mensagem } = useAutenticacao();
  const { atualizarPerfil } = useOutletContext<LayoutOutletContext>();
  const [profile, setProfile] = useState<Perfil | null>(null);
  const [draft, setDraft] = useState<Perfil>({
    name: '',
    email: '',
    phone: '',
  });
  const [carregando, setCarregando] = useState(true);
  const [tentativa, setTentativa] = useState(0);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    let ativo = true;
    servicos.perfil.obter()
      .then((perfil) => {
        if (!ativo) return;
        setProfile(perfil);
        setDraft(perfil);
      })
      .catch((e: unknown) => {
        if (ativo)
          setErro(
            e instanceof Error
              ? e.message
              : 'Não foi possível carregar os dados.'
          );
      })
      .finally(() => {
        if (ativo) setCarregando(false);
      });
    return () => {
      ativo = false;
    };
  }, [tentativa]);

  async function salvarPerfil(e: FormEvent) {
    e.preventDefault();
    if (salvando) return;
    setSalvando(true);
    setErro(null);
    setSaved(false);
    try {
      const perfil = await servicos.perfil.atualizar(draft);
      setProfile(perfil);
      setDraft(perfil);
      atualizarPerfil(perfil);
      setSaved(true);
    } catch (e) {
      setErro(
        e instanceof Error ? e.message : 'Não foi possível salvar o perfil.'
      );
    } finally {
      setSalvando(false);
    }
  }

  if (carregando)
    return <Carregamento mensagem="Carregando dados…" centralizado />;
  if (!profile)
    return (
      <Alert variante="perigo">
        {erro ?? 'Dados indisponíveis.'}
        <Button
          variante="contorno"
          tamanho="pequeno"
          onClick={() => {
            setErro(null);
            setCarregando(true);
            setTentativa((anterior) => anterior + 1);
          }}
        >
          Tentar novamente
        </Button>
      </Alert>
    );
  return (
    <div className="minha-conta-page" aria-busy={salvando}>
      {erro && <Alert variante="perigo">{erro}</Alert>}
      {mensagem && <Alert variante="perigo">{mensagem}</Alert>}
      <CabecalhoPagina
        titulo="Minha conta"
        descricao="Gerencie os dados da sua conta. As alterações são salvas no servidor."
        acoes={<Button variante="contorno" disabled={entrando || salvando} onClick={() => void sair()}>Sair da conta</Button>}
      />
      <Card>
        <div className="minha-conta-page__profile">
          <Avatar nome={profile.name} tamanho="grande" />
          <div>
            <h2>{profile.name}</h2>
            <p className="minha-conta-page__muted">Seu perfil Roamly</p>
          </div>
        </div>
        <Formulario espacamento="grande" onSubmit={salvarPerfil}>
          <Campo
            rotulo="Nome"
            disabled={salvando}
            minLength={2}
            maxLength={150}
            required
            value={draft.name}
            onChange={(e) => {
              setDraft({ ...draft, name: e.target.value });
              setSaved(false);
            }}
          />
          <Campo
            rotulo="E-mail"
            disabled={salvando}
            type="email"
            required
            value={draft.email}
            onChange={(e) => {
              setDraft({ ...draft, email: e.target.value });
              setSaved(false);
            }}
          />
          <Campo
            rotulo="Telefone"
            disabled={salvando}
            maxLength={40}
            type="tel"
            value={draft.phone}
            onChange={(e) => {
              setDraft({ ...draft, phone: e.target.value });
              setSaved(false);
            }}
          />
          <FormularioAcoes>
            <Button type="submit" larguraTotal disabled={salvando}>
              Salvar alterações
            </Button>
          </FormularioAcoes>
          {saved && (
            <Alert variante="sucesso">Perfil atualizado com sucesso.</Alert>
          )}
        </Formulario>
      </Card>
    </div>
  );
}
