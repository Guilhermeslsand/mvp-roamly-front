import { useEffect, useRef, useState, type FormEvent } from 'react';
import { servicos } from '../../services';
import type { DetalhesReserva } from '../../types/servicos';
import type { Passageiro } from '../../types/viagem';
import { Button } from '../Button/Button';
import { Alert } from '../Alert/Alert';
import { Carregamento } from '../Carregamento/Carregamento';
import './PassageirosReserva.css';

/** Lista os viajantes confirmados e permite editar um registro por vez. */
export function PassageirosReserva({ codigo }: Readonly<{ codigo: string }>) {
  const [reserva, setReserva] = useState<DetalhesReserva | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState(false);
  const [tentativa, setTentativa] = useState(0);
  const [edicao, setEdicao] = useState<{
    indice: number;
    dados: Passageiro;
  } | null>(null);
  const [salvando, setSalvando] = useState(false);
  const ativo = useRef(false);
  const gravando = useRef(false);

  useEffect(() => {
    let vigente = true;
    ativo.current = true;
    servicos.reserva
      .obterPorCodigo(codigo)
      .then((dados) => {
        if (!vigente) return;
        if (!dados.confirmed || dados.bookingCode !== codigo)
          throw new Error('Reserva confirmada não encontrada.');
        setReserva(dados);
      })
      .catch((e: unknown) => {
        if (vigente)
          setErro(
            e instanceof Error ? e.message : 'Falha ao consultar passageiros.'
          );
      })
      .finally(() => {
        if (vigente) setCarregando(false);
      });
    return () => {
      vigente = false;
      ativo.current = false;
    };
  }, [codigo, tentativa]);

  /** Substitui somente o campo do passageiro selecionado por meio de estado imutável. */
  function alterar(campo: keyof Passageiro, valor: string) {
    setEdicao((atual) =>
      atual ? { ...atual, dados: { ...atual.dados, [campo]: valor } } : null
    );
  }
  /** Impede o envio HTML padrão e persiste os dados do formulário antes de avançar ou atualizar a interface. */
  async function salvar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!edicao || gravando.current) return;
    gravando.current = true;
    setSalvando(true);
    setErro('');
    setSucesso(false);
    try {
      const dados = await servicos.reserva.atualizarPassageiro(
        codigo,
        edicao.indice,
        edicao.dados
      );
      if (!dados.confirmed || dados.bookingCode !== codigo)
        throw new Error('A API retornou uma reserva inválida.');
      if (ativo.current) {
        setReserva(dados);
        setEdicao(null);
        setSucesso(true);
      }
    } catch (e) {
      if (ativo.current)
        setErro(
          e instanceof Error
            ? e.message
            : 'Não foi possível atualizar o passageiro.'
        );
    } finally {
      gravando.current = false;
      if (ativo.current) setSalvando(false);
    }
  }
  if (carregando)
    return <Carregamento mensagem="Carregando passageiros…" centralizado />;
  if (!reserva)
    return (
      <Alert variante="perigo">
        {erro || 'Dados indisponíveis.'}{' '}
        <Button
          variante="contorno"
          onClick={() => {
            setErro('');
            setCarregando(true);
            setTentativa((n) => n + 1);
          }}
        >
          Tentar novamente
        </Button>
      </Alert>
    );
  return (
    <div className="passageiros-reserva" aria-busy={salvando}>
      {erro && <Alert variante="perigo">{erro}</Alert>}
      {sucesso && (
        <Alert variante="sucesso">Dados do passageiro atualizados.</Alert>
      )}
      {edicao ? (
        <form className="passageiros-reserva__formulario" onSubmit={salvar}>
          <h3>Passageiro {edicao.indice + 1}</h3>
          <label className="passageiros-reserva__campo">
            <span className="passageiros-reserva__rotulo">Nome completo</span>
            <input className="passageiros-reserva__entrada"
              required
              maxLength={200}
              value={edicao.dados.name}
              disabled={salvando}
              onChange={(e) => alterar('name', e.target.value)} />
          </label>
          <label className="passageiros-reserva__campo">
            <span className="passageiros-reserva__rotulo">Passaporte</span>
            <input className="passageiros-reserva__entrada"
              required
              maxLength={200}
              value={edicao.dados.passport}
              disabled={salvando}
              onChange={(e) => alterar('passport', e.target.value)} />
          </label>
          <label className="passageiros-reserva__campo">
            <span className="passageiros-reserva__rotulo">Data de nascimento</span>
            <input className="passageiros-reserva__entrada"
              type="date"
              required
              value={edicao.dados.birth}
              disabled={salvando}
              onChange={(e) => alterar('birth', e.target.value)} />
          </label>
          <label className="passageiros-reserva__campo">
            <span className="passageiros-reserva__rotulo">E-mail (opcional)</span>
            <input className="passageiros-reserva__entrada"
              type="email"
              value={edicao.dados.email}
              disabled={salvando}
              onChange={(e) => alterar('email', e.target.value)} />
          </label>
          <div className="passageiros-reserva__acoes">
            <Button
              variante="contorno"
              disabled={salvando}
              onClick={() => {
                setEdicao(null);
                setErro('');
              }}
            >
              Cancelar
            </Button>
            <Button type="submit" carregando={salvando}>
              Salvar alterações
            </Button>
          </div>
        </form>
      ) : (
        <>
          <p>
            {reserva.passengers.length} passageiro(s) · Reserva {codigo}
          </p>
          {reserva.passengers.length === 0 && (
            <p>Nenhum passageiro cadastrado.</p>
          )}
          <ul className="passageiros-reserva__lista">
            {reserva.passengers.map((passageiro, indice) => (
              <li key={indice}>
                <Button
                  variante="contorno"
                  larguraTotal
                  onClick={() => {
                    setEdicao({ indice, dados: { ...passageiro } });
                    setErro('');
                    setSucesso(false);
                  }}
                >
                  {passageiro.name} {indice === 0 ? ' (Titular)' : ''} — Ver
                  dados
                </Button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
