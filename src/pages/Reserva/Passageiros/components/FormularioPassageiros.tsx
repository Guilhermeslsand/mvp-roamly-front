import type { DetalhesReserva } from '../../../../types/servicos';
import type { AcoesReserva } from '../../../../contexts/ReservaContext';
import type { Passageiro } from '../../../../types/viagem';
import { PageActions } from '../../../../components/PageActions/PageActions';
import { CabecalhoPagina } from '../../../../components/CabecalhoPagina/CabecalhoPagina';
import { Card } from '../../../../components/Card/Card';
import { Button } from '../../../../components/Button/Button';
import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { caminhos } from '../../../../constantes/navegacao';
import '../../Reserva.css';


/** Mantém os campos e a quantidade de passageiros do rascunho; preserva valores digitados ao ajustar a quantidade. */
export function FormularioPassageiros({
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
  /** Atualiza a quantidade no servidor antes de redimensionar a lista local, preservando passageiros existentes. */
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
  /** Substitui somente o campo do passageiro selecionado por meio de estado imutável. */
  function alterar(i: number, campo: keyof Passageiro, valor: string) {
    setPassageiros((lista) =>
      lista.map((p, j) => (i === j ? { ...p, [campo]: valor } : p))
    );
  }
  /** Evita a submissão padrão do navegador e encaminha os dados validados à operação responsável. */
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
    <div className="passageiros" aria-busy={salvando}>
      <Card className="reserva-card passageiros-pagina__card">
        <CabecalhoPagina
          titulo="Dados dos Passageiros"
          descricao="Informe os dados fictícios de cada passageiro para a simulação."
        />
        <form className="passageiros__formulario" onSubmit={enviar}>
          <div className="passageiros__quantidade">
            <label className="passageiros__campo">
              <span className="passageiros__rotulo">Quantidade de passageiros</span>
              <select className="passageiros__entrada"
                value={quantidade}
                disabled={salvando}
                onChange={(e) => setQuantidade(Number(e.target.value))}>{[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}</select>
            </label>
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
              <fieldset className={`passageiros__secao passageiros__secao--${i === 0 ? 'titular' : 'secundario'}`} ><legend className="passageiros__titulo">{`PASSAGEIRO ${i + 1}${i === 0 ? ' (TITULAR)' : ''}`}</legend>
                <div className="passageiros__grupo" >
                  <label className="passageiros__campo">
                    <span className="passageiros__rotulo">Nome Completo</span>
                    <input className="passageiros__entrada"
                      value={p.name}
                      required
                      maxLength={200}
                      disabled={salvando}
                      onChange={(e) => alterar(i, 'name', e.target.value)} />
                  </label>
                  <label className="passageiros__campo">
                    <span className="passageiros__rotulo">Número do Passaporte</span>
                    <input className="passageiros__entrada"
                      value={p.passport}
                      required
                      maxLength={200}
                      disabled={salvando}
                      onChange={(e) => alterar(i, 'passport', e.target.value)} />
                  </label>
                  <label className="passageiros__campo">
                    <span className="passageiros__rotulo">Data de Nascimento</span>
                    <input className="passageiros__entrada"
                      type="date"
                      required
                      value={p.birth}
                      disabled={salvando}
                      onChange={(e) => alterar(i, 'birth', e.target.value)} />
                  </label>
                  <label className="passageiros__campo">
                    <span className="passageiros__rotulo">E-mail de Contato (opcional)</span>
                    <input className="passageiros__entrada"
                      type="email"
                      value={p.email}
                      disabled={salvando}
                      onChange={(e) => alterar(i, 'email', e.target.value)} />
                  </label>
                </div>
              </fieldset>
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