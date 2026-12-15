export type DocumentType = 'Nota' | 'Cupom' | 'CT-e' | 'Romaneio' | 'Outro'

export type DocumentState =
  | 'Recebido'
  | 'Em conferência'
  | 'Aguardando efetivação'
  | 'Efetivado'
  | 'Rejeitado'
  | 'Duplicado'

export interface MonitorDocument {
  id: string
  numero: string
  tipo: DocumentType
  empresaId: string
  empresaNome: string
  remetente: string
  dataRecebimento: string // YYYY-MM-DD
  horaRecebimento?: string
  valor?: number
  estado: DocumentState
  motivoRejeicao?: string
  duplicadoDeId?: string
  arquivoUrl: string
  arquivoNome: string
  categoriaSugerida?: string
  emissor?: string
  cnpjEmissor?: string
  conferido?: {
    emissor: boolean
    valor: boolean
    data: boolean
    categoria: boolean
    empresaDestino: boolean
  }
  lancamentoId?: string
  observacoes?: string
}

export interface Company {
  id: string
  nome: string
  razaoSocial: string
  cnpj: string
  vinculoAtivo: boolean
  cidadeUf: string
  segmento: 'Transporte e Cargas' | 'Locação de Frotas' | 'Serviços e Manutenção'
  contasBancarias: { id: string; banco: string; agencia: string; conta: string; saldo: number }[]
}

export interface MovimentacaoFinanceira {
  id: string
  empresaId: string
  data: string
  descricao: string
  categoria: string
  contaId: string
  contaNome: string
  tipo: 'receita' | 'despesa'
  valor: number
  documentoRef?: string
  origem: 'Monitor' | 'Manual' | 'Conciliação' | 'Recorrência' | 'Planilha'
}

export interface ContaPagarReceber {
  id: string
  empresaId: string
  tipo: 'pagar' | 'receber'
  descricao: string
  entidade: string // Cliente ou Fornecedor
  vencimento: string
  valor: number
  estado: 'Em aberto' | 'Agendado' | 'Pago' | 'Recebido' | 'Vencido'
  categoria: string
  codigoBarrasOuChavePix?: string
}

export interface BankStatementLine {
  id: string
  extratoId: string
  data: string
  descricao: string
  valor: number
  tipo: 'credito' | 'debito'
  estadoConciliacao: 'pendente' | 'conciliado' | 'divergente'
  sugestaoMovimentoId?: string
  sugestaoDescricao?: string
  sugestaoConfianca?: number // 0-100
  movimentoConciliadoId?: string
}

export interface BankStatement {
  id: string
  empresaId: string
  nomeArquivo: string
  dataImportacao: string
  periodo: string
  banco: string
  totalLinhas: number
  linhasConciliadas: number
  estado: 'Em conciliação' | 'Conciliado'
}

export interface Recorrencia {
  id: string
  empresaId: string
  descricao: string
  categoria: string
  tipo: 'despesa' | 'receita'
  frequencia: 'Mensal' | 'Quinzenal' | 'Semanal' | 'Anual'
  valor: number
  diaVencimento: number
  proximaData: string
  ativo: boolean
}

export type OrdemServicoState = 'aberta' | 'em execução' | 'concluída' | 'cancelada'

export interface OrdemServico {
  id: string
  numero: string
  empresaId: string
  clienteNome: string
  clienteCnpjCpf: string
  veiculoOuPlaca?: string
  motoristaResponsavel?: string
  dataAbertura: string
  dataPrevisao: string
  estado: OrdemServicoState
  valorTotal: number
  descricao: string
  itens: { descricao: string; qtd: number; valorUnit: number }[]
  fotosAnexas?: string[]
}

export type ViagemState = 'Planejada' | 'Em trânsito' | 'Concluída' | 'Cancelada'

export interface Viagem {
  id: string
  codigo: string
  empresaId: string
  origem: string
  destino: string
  motoristaId: string
  motoristaNome: string
  veiculoPlaca: string
  dataSaida: string
  dataChegadaPrevista: string
  estado: ViagemState
  cteRomaneioNumero?: string
  adiantamento: number
  despesasComprovadas: number
  saldoContaCorrente: number
}

export interface Contrato {
  id: string
  numero: string
  empresaId: string
  clienteOuFornecedor: string
  objeto: string
  dataInicio: string
  dataFim: string
  valorMensal: number
  estado: 'Vigente' | 'A vencer' | 'Encerrado'
}

export interface Orcamento {
  id: string
  numero: string
  empresaId: string
  cliente: string
  data: string
  valor: number
  estado: 'draft' | 'enviado' | 'aprovado' | 'convertido'
  validade: string
}

export interface Pedido {
  id: string
  numero: string
  empresaId: string
  cliente: string
  data: string
  valorTotal: number
  estado: 'Em aberto' | 'Faturado' | 'Entregue' | 'Cancelado'
}

export interface Frete {
  id: string
  cte: string
  empresaId: string
  remetente: string
  destinatario: string
  pesoKg: number
  valorFrete: number
  veiculoPlaca: string
  dataEmissao: string
  estado: 'Emitido' | 'Em trânsito' | 'Entregue'
}

export interface CadastroEntidade {
  id: string
  empresaId: string
  tipo: 'cliente' | 'fornecedor' | 'motorista' | 'veiculo' | 'rota'
  nome: string
  documento: string // CPF / CNPJ / CNH / Placa
  contato: string
  detalhes?: string
  status: 'Ativo' | 'Inativo'
}

export interface ItemServico {
  id: string
  empresaId: string
  codigo: string
  nome: string
  tipo: 'Serviço' | 'Item / Peça'
  unidade: 'UN' | 'HR' | 'KM' | 'VIAGEM'
  precoUnitario: number
}
