import { useEffect, useState, type FormEvent } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { codigoReservaValido } from '../../../utils/codigoReserva';
import { Button } from '../../../components/Button/Button';
import { CabecalhoPagina } from '../../../components/CabecalhoPagina/CabecalhoPagina';
import { Card } from '../../../components/Card/Card';
import { Alert } from '../../../components/Alert/Alert';
import { Carregamento } from '../../../components/Carregamento/Carregamento';
import type { DadosFinanceiros } from '../../../types/servicos';
import { servicos } from '../../../services';
import { ControleOrcamento } from './components/ControleOrcamento';
import { FormularioDespesa } from './components/FormularioDespesa';
import { ResumoFinanceiro } from './components/ResumoFinanceiro';
import { TabelaDespesas } from './components/TabelaDespesa';
import { PageActions } from '../../../components/PageActions/PageActions';
import { caminhos } from '../../../constantes/navegacao';
import './ControleFinanceiro.css';

/** Lê o parâmetro da rota e não monta a consulta sem uma reserva válida. */
export function ControleFinanceiro() {
  const { codigo } = useParams<'codigo'>();
  if (!codigoReservaValido(codigo)) {
    return <Navigate to={caminhos.roteiro} replace />;
  }
  return <FinanceiroDaReserva key={codigo} codigo={codigo} />;
}

/** Mantém os estados e as operações isolados por código de reserva. */
function FinanceiroDaReserva({ codigo }: Readonly<{ codigo: string }>) {
  const [data, setData] = useState<DadosFinanceiros | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [tentativa, setTentativa] = useState(0);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [budgetDraft, setBudgetDraft] = useState('');
  const [description, setDescription] = useState('');
  const [value, setValue] = useState('');

  useEffect(() => {
    let ativo = true;
    // Uma única consulta retorna o preço confirmado, o orçamento e as despesas.
    servicos.financeiro.obter(codigo)
      .then((financeiro) => {
        if (!ativo) return;
        setData(financeiro);
        setBudgetDraft(String(financeiro.budget));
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
  }, [tentativa, codigo]);

  if (carregando)
    return <Carregamento mensagem="Carregando dados…" centralizado />;
  if (!data)
    return (
      <div className="controle-financeiro-page">
        <CabecalhoPagina titulo="Controle financeiro" descricao={`Reserva ${codigo}`} />
        <Alert variante="perigo">
          <span>Não foi possível carregar o financeiro da reserva {codigo}. {erro ?? 'Dados indisponíveis.'}</span>
        </Alert>
        <PageActions back={caminhos.roteiro}>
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
        </PageActions>
      </div>
    );
  const { payable, budget, expenses } = data;

  const extra = expenses.reduce((sum, item) => sum + item.value, 0);
  const spent = payable + extra;
  /** Envia o novo orçamento para a reserva atual e sincroniza o formulário com a resposta persistida. */
  async function salvarOrcamento(e: FormEvent) {
    e.preventDefault();
    if (salvando) return;
    setSalvando(true);
    setErro(null);
    try {
      const atualizado = await servicos.financeiro.atualizarOrcamento(
        codigo, Number(budgetDraft)
      );
      setData(atualizado);
      setBudgetDraft(String(atualizado.budget));
    } catch (e) {
      setErro(
        e instanceof Error ? e.message : 'Não foi possível salvar o orçamento.'
      );
    } finally {
      setSalvando(false);
    }
  }

  /** Registra a despesa na reserva selecionada; limpa o formulário somente depois de salvar. */
  async function adicionarDespesa(e: FormEvent) {
    e.preventDefault();
    if (salvando) return;
    setSalvando(true);
    setErro(null);
    try {
      setData(
        await servicos.financeiro.adicionarDespesa(codigo, description, Number(value))
      );
      setDescription('');
      setValue('');
    } catch (e) {
      setErro(
        e instanceof Error ? e.message : 'Não foi possível adicionar a despesa.'
      );
    } finally {
      setSalvando(false);
    }
  }

  /** Remove a despesa pelo identificador e atualiza o resumo com os dados retornados pelo servidor. */
  async function removerDespesa(id: string) {
    if (salvando) return;
    setSalvando(true);
    setErro(null);
    try {
      setData(await servicos.financeiro.removerDespesa(codigo, id));
    } catch (e) {
      setErro(
        e instanceof Error ? e.message : 'Não foi possível remover a despesa.'
      );
    } finally {
      setSalvando(false);
    }
  }

  return (
    <div className="controle-financeiro-page" aria-busy={salvando}>
      {erro && <Alert variante="perigo">{erro}</Alert>}

      <CabecalhoPagina
        titulo="Controle financeiro"
        descricao={`Acompanhe as despesas da reserva ${codigo}.`}
      />

      <ResumoFinanceiro pacote={payable} gastosExtras={extra} total={spent} />

      <ControleOrcamento
        orcamento={budget}
        total={spent}
        valorFormulario={budgetDraft}
        salvando={salvando}
        aoAlterar={setBudgetDraft}
        aoSalvar={salvarOrcamento}
      />

      <Card>
        <FormularioDespesa
          descricao={description}
          valor={value}
          salvando={salvando}
          aoAlterarDescricao={setDescription}
          aoAlterarValor={setValue}
          aoAdicionar={adicionarDespesa}
        />

        <TabelaDespesas
          despesas={expenses}
          salvando={salvando}
          aoRemover={removerDespesa}
        />
      </Card>
      <PageActions back={caminhos.roteiro} />
    </div>
  );
}
