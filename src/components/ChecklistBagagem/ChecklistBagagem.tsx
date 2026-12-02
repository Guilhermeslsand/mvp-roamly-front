import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Button } from '../Button/Button';
import { CabecalhoPagina } from '../CabecalhoPagina/CabecalhoPagina';
import { Card } from '../Card/Card';
import { CaixaSelecao } from '../SelectBox/SelectBox';
import { BarraProgresso } from '../BarraProgresso/BarraProgresso';
import { Alert } from '../Alert/Alert';
import { Carregamento } from '../Carregamento/Carregamento';
import { servicos } from '../../services';
import type { ItemBagagem } from '../../types/viagem';
import './ChecklistBagagem.css';

/** Carrega o checklist da reserva indicada e mantém as alterações isoladas pelo código. */
export function ChecklistBagagem({ codigo }: Readonly<{ codigo: string }>) {
  const [checklist, setChecklist] = useState<ItemBagagem[] | null>(null);
  const [label, setLabel] = useState('');
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [tentativa, setTentativa] = useState(0);
  const gravando = useRef(false);

  useEffect(() => {
    let ativo = true;
    servicos.listaBagagem
      .obter(codigo)
      .then((itens) => {
        if (ativo) setChecklist(itens);
      })
      .catch((e: unknown) => {
        if (ativo)
          setErro(
            e instanceof Error
              ? e.message
              : 'Não foi possível carregar a bagagem.'
          );
      })
      .finally(() => {
        if (ativo) setCarregando(false);
      });
    return () => {
      ativo = false;
    };
  }, [tentativa, codigo]);

  /** Persiste a mudança de conclusão do item de bagagem antes de atualizar a coleção local. */
  async function alternar(id: string) {
    if (gravando.current) return;
    gravando.current = true;
    setSalvando(true);
    setErro(null);
    try {
      setChecklist(await servicos.listaBagagem.alternar(codigo, id));
    } catch (e) {
      setErro(
        e instanceof Error ? e.message : 'Não foi possível atualizar o item.'
      );
    } finally {
      gravando.current = false;
      setSalvando(false);
    }
  }

  /** Valida o novo item e persiste a inclusão antes de limpar o campo. */
  async function adicionar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (gravando.current) return;
    if (!label.trim()) {
      setErro('Informe a descrição do item.');
      return;
    }
    gravando.current = true;
    setSalvando(true);
    setErro(null);
    try {
      setChecklist(await servicos.listaBagagem.adicionar(codigo, label.trim()));
      setLabel('');
    } catch (e) {
      setErro(
        e instanceof Error ? e.message : 'Não foi possível adicionar o item.'
      );
    } finally {
      gravando.current = false;
      setSalvando(false);
    }
  }

  if (carregando)
    return <Carregamento mensagem="Carregando bagagem…" centralizado />;
  if (!checklist)
    return (
      <Alert variante="perigo">
        {erro ?? 'Bagagem indisponível.'}
        <Button
          variante="contorno"
          tamanho="pequeno"
          onClick={() => {
            setErro(null);
            setCarregando(true);
            setTentativa((n) => n + 1);
          }}
        >
          Tentar novamente
        </Button>
      </Alert>
    );

  const done = checklist.filter((item) => item.done).length;
  return (
    <div className="lista-bagagem-page" aria-busy={salvando}>
      <CabecalhoPagina
        titulo="Itens da bagagem"
        descricao="Organize os itens necessários antes de viajar."
      />
      {erro && <Alert variante="perigo">{erro}</Alert>}
      <Card>
        <BarraProgresso
          rotulo={`${done} de ${checklist.length} itens concluídos`}
          valor={done}
          maximo={checklist.length}
          variante="sucesso"
        />
        {checklist.length === 0 && (
          <p>Nenhum item cadastrado. Adicione o primeiro item abaixo.</p>
        )}
        <ul className="lista-bagagem-page__list">
          {checklist.map((i) => (
            <li
              className={`lista-bagagem-page__list-item${i.done ? ' lista-bagagem-page__list-item--done' : ''}`}
              key={i.id}
            >
              <CaixaSelecao
                rotulo={i.label}
                checked={i.done}
                disabled={salvando}
                onChange={() => {
                  void alternar(i.id);
                }}
              />
            </li>
          ))}
        </ul>
        <form className="lista-bagagem-page__formulario" onSubmit={adicionar}>
          <label className="lista-bagagem-page__campo">
            Novo item
            <input
              className="lista-bagagem-page__entrada"
              required
              maxLength={200}
              value={label}
              disabled={salvando}
              onChange={(e) => setLabel(e.target.value)}
            />
          </label>
          <Button type="submit" larguraTotal disabled={salvando}>
            Adicionar item
          </Button>
        </form>
      </Card>
    </div>
  );
}
