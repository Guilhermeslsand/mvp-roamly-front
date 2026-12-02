import { useReserva } from '../../../contexts/ReservaContext';
import { Alert } from '../../../components/Alert/Alert';
import { Carregamento } from '../../../components/Carregamento/Carregamento';
import { Button } from '../../../components/Button/Button';
import { Navigate } from 'react-router-dom';
import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { caminhos } from '../../../constantes/navegacao';
import type { DetalhesReserva } from '../../../services/contratos';
import type { AcoesReserva } from '../../../contexts/ReservaContext';
import type { Passageiro } from '../../../types/viagem';
import { PageActions } from '../../../components/PageActions/PageActions';
import { CabecalhoPagina } from '../../../components/CabecalhoPagina/CabecalhoPagina';
import { Card } from '../../../components/Card/Card';
import { Campo, CampoSelect } from '../../../components/Field/Field';
import {
  FormularioGrupo,
  FormularioSecao,
} from '../../../components/Formulario/Formulario';
import '../Reserva.css';

function FormularioPassageiros({
  reserva,
  salvando,
  salvarPassageiros,
  atualizarViagem,
}: Pick<AcoesReserva, 'salvarPassageiros' | 'atualizarViagem'> & {
  reserva: DetalhesReserva;
  salvando: boolean;
}) {
  const navigate = useNavigate();
  const [passageiros, setPassageiros] = useState<Passageiro[]>(() =>
    Array.from(
      { length: reserva.trip.passengers },
      (_, i) =>
        reserva.passengers[i] ?? {
          name: '',
          passport: '',
          birth: '',
          email: '',
        }
    )
  );
  const [quantidade, setQuantidade] = useState(reserva.trip.passengers);
  const quantidadePendente = quantidade !== reserva.trip.passengers;
  function alterarQuantidade() {
    if (salvando || !quantidadePendente) return;
    void atualizarViagem({ passengers: quantidade }, (dados) => {
      setPassageiros((lista) =>
        Array.from(
          { length: dados.trip.passengers },
          (_, i) =>
            lista[i] ??
            dados.passengers[i] ?? {
              name: '',
              passport: '',
              birth: '',
              email: '',
            }
        )
      );
      setQuantidade(dados.trip.passengers);
    });
  }
  function alterar(i: number, campo: keyof Passageiro, valor: string) {
    setPassageiros((lista) =>
      lista.map((p, j) => (i === j ? { ...p, [campo]: valor } : p))
    );
  }
  function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (
      !salvando &&
      !quantidadePendente &&
      passageiros.length === reserva.trip.passengers
    )
      void salvarPassageiros(passageiros, () => navigate(caminhos.pagamento));
  }
  return (
    <div className="container" aria-busy={salvando}>
      <Card className="reserva-pagina__card passageiros-pagina__card">
        <CabecalhoPagina
          titulo="Dados dos Passageiros"
          descricao="Informe os dados fictícios de cada passageiro para a simulação."
        />
        <form className="passageiros__formulario" onSubmit={enviar}>
          <div className="passageiros__quantidade">
            <CampoSelect
              rotulo="Quantidade de passageiros"
              value={quantidade}
              disabled={salvando}
              onChange={(e) => setQuantidade(Number(e.target.value))}
            >
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </CampoSelect>
            <Button
              disabled={salvando || !quantidadePendente}
              onClick={alterarQuantidade}
            >
              Atualizar quantidade
            </Button>
          </div>
          {quantidadePendente && (
            <p role="status">
              Aplique a nova quantidade antes de continuar.{' '}
              {quantidade < reserva.trip.passengers
                ? 'Os últimos passageiros serão removidos.'
                : 'Preencha os novos passageiros após atualizar.'}
            </p>
          )}
          {passageiros.map((p, i) => (
            <Card
              key={i}
              className={`passageiros__cartao passageiros__cartao--${i === 0 ? 'titular' : 'secundario'}`}
            >
              <FormularioSecao
                titulo={`PASSAGEIRO ${i + 1}${i === 0 ? ' (TITULAR)' : ''}`}
                className={`passageiros__secao passageiros__secao--${i === 0 ? 'titular' : 'secundario'}`}
              >
                <FormularioGrupo colunas={2} className="passageiros__grupo">
                  <Campo
                    rotulo="Nome Completo"
                    value={p.name}
                    required
                    maxLength={200}
                    disabled={salvando}
                    onChange={(e) => alterar(i, 'name', e.target.value)}
                  />
                  <Campo
                    rotulo="Número do Passaporte"
                    value={p.passport}
                    required
                    maxLength={200}
                    disabled={salvando}
                    onChange={(e) => alterar(i, 'passport', e.target.value)}
                  />
                  <Campo
                    rotulo="Data de Nascimento"
                    type="date"
                    required
                    value={p.birth}
                    disabled={salvando}
                    onChange={(e) => alterar(i, 'birth', e.target.value)}
                  />
                  <Campo
                    rotulo="E-mail de Contato (opcional)"
                    type="email"
                    value={p.email}
                    disabled={salvando}
                    onChange={(e) => alterar(i, 'email', e.target.value)}
                  />
                </FormularioGrupo>
              </FormularioSecao>
            </Card>
          ))}
          <PageActions back={caminhos.resumoReserva}>
            <Button
              type="submit"
              carregando={salvando}
              disabled={quantidadePendente}
            >
              Continuar para pagamento
            </Button>
          </PageActions>
        </form>
      </Card>
    </div>
  );
}
export function Passageiros() {
  const {
    reserva,
    carregando,
    salvando,
    erro,
    carregarReserva,
    salvarPassageiros,
    atualizarViagem,
  } = useReserva();
  if (carregando)
    return <Carregamento mensagem="Carregando viagem…" centralizado />;
  if (!reserva)
    return (
      <Alert variante="perigo">
        {erro || 'Dados indisponíveis.'}{' '}
        <Button variante="contorno" onClick={carregarReserva}>
          Tentar novamente
        </Button>
      </Alert>
    );
  if (reserva.confirmed) return <Navigate to={caminhos.viagem} replace />;
  return (
    <>
      {erro && (
        <Alert variante="perigo">
          {erro}{' '}
          <Button
            variante="contorno"
            tamanho="pequeno"
            disabled={salvando}
            onClick={carregarReserva}
          >
            Atualizar dados
          </Button>
        </Alert>
      )}
      <FormularioPassageiros
        key={`${reserva.trip.destination}:${reserva.trip.departure}:${reserva.trip.returnDate}`}
        reserva={reserva}
        salvando={salvando}
        salvarPassageiros={salvarPassageiros}
        atualizarViagem={atualizarViagem}
      />
    </>
  );
}
