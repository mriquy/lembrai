const CHAVE_STORAGE = 'lembrai_datas_v1';
const CHAVE_TEMA = 'lembrai_tema_escuro';
const CHAVE_FERIADOS = 'lembrai_mostrar_feriados';

const ORCAMENTOS = {
  economico: { label: 'Econômico', icone: 'wallet', busca: 'barato acessível' },
  intermediario: { label: 'Intermediário', icone: 'dollar', busca: 'bom custo benefício' },
  caprichado: { label: 'Caprichado', icone: 'gem', busca: 'especial luxo' }
};

const RELACOES = {
  familia: 'Família',
  amor: 'Amor / Parceiro(a)',
  amizade: 'Amigo(a)',
  trabalho: 'Trabalho / Conhecido'
};

const SUGESTOES = {
  aventureira: {
    label: 'Aventureira',
    icone: 'mountain',
    buscaHotel: 'chalé cabana hotel fazenda natureza',
    buscaTurismo: 'parque natural mirante cachoeira trilha',
    presentes: {
      economico: ['Garrafa térmica esportiva ou lanterna recarregável', 'Buff multiuso ou kit de primeiros socorros compacto'],
      intermediario: ['Mochila de trilha ergonômica ou óculos com proteção UV', 'Jaqueta corta-vento ou rede portátil para camping'],
      caprichado: ['Voucher para voo de balão, paraquedas ou mergulho', 'Barraca técnica, relógio GPS outdoor ou viagem de ecoturismo']
    },
    passeios: {
      economico: ['Trilha leve em parque gratuito com piquenique', 'Caminhada até mirante para ver o pôr do sol'],
      intermediario: ['Parque de arvorismo, caiaque ou passeio guiado em cachoeira', 'Aluguel de bicicleta em rota verde panorâmica'],
      caprichado: ['Fim de semana de rafting, rapel ou expedição guiada', 'Passeio de balão ou travessia de lancha em ilhas']
    },
    hoteis: {
      economico: ['Camping estruturado ou hostel em meio à natureza', 'Pousada simples perto de trilhas locais'],
      intermediario: ['Chalé acolhedor na serra com café colonial', 'Hotel fazenda com lago e trilhas próprias'],
      caprichado: ['Glamping de luxo ou cabana exclusiva com vista panorâmica', 'Lodge ecológico premium com atividades guiadas']
    },
    turismo: {
      economico: ['Parques municipais e trilhas ecológicas abertas', 'Mirantes públicos de fácil acesso'],
      intermediario: ['Parques estaduais, cachoeiras com estrutura e grutas', 'Passeios de ecoturismo com guia local'],
      caprichado: ['Expedição privativa por cânions ou chapadas', 'Reserva natural exclusiva com tour fotográfico']
    }
  },
  caseira: {
    label: 'Caseira / Relax',
    icone: 'sofa',
    buscaHotel: 'pousada spa relaxante hidromassagem',
    buscaTurismo: 'jardim botanico spa cafeteria aconchegante',
    presentes: {
      economico: ['Kit de chás especiais, vela aromática ou caneca personalizada', 'Livro de ficção leve ou meia macia de inverno'],
      intermediario: ['Manta aconchegante, pijama confortável ou prensa francesa', 'Difusor elétrico com óleos essenciais ou assinatura de streaming'],
      caprichado: ['Dia completo em spa de alto padrão ou roupão de hotel', 'Cafeteira expresso automática ou fone com cancelamento de ruído']
    },
    passeios: {
      economico: ['Noite de cinema em casa com pipoca gourmet e jogos', 'Tarde em biblioteca ou praça arborizada com café'],
      intermediario: ['Cafeteria tranquila seguida de visita a livraria charmosa', 'Sessão de massagem relaxante ou cinema VIP'],
      caprichado: ['Day use em spa completo com piscina aquecida e banho de ofurô', 'Estadia silenciosa de fim de semana com serviço de quarto']
    },
    hoteis: {
      economico: ['Pousada familiar tranquila com jardim interno', 'Apartamento bem equipado e silencioso para descansar'],
      intermediario: ['Pousada com lareira e café da manhã na cama', 'Hotel com piscina aquecida e sauna'],
      caprichado: ['Resort spa all-inclusive ou chalé com banheira panorâmica', 'Casa de campo privativa com aquecedor e massagem no local']
    },
    turismo: {
      economico: ['Praças silenciosas, parques arborizados e livrarias de rua', 'Jardins públicos para caminhada calma'],
      intermediario: ['Jardins botânicos, cafeterias artesanais e spas urbanos', 'Estâncias hidrominerais de bate e volta'],
      caprichado: ['Complexos termais exclusivos e retreats de bem-estar', 'Roteiro relax com motorista e paradas em cafés autorais']
    }
  },
  gourmet: {
    label: 'Gourmet',
    icone: 'utensils',
    buscaHotel: 'hotel boutique gastronomico restaurante',
    buscaTurismo: 'mercado municipal restaurante vinicola rota gastronomica',
    presentes: {
      economico: ['Café especial moído na hora, geleia artesanal ou chocolate fino', 'Especiarias importadas ou caderno de receitas personalizado'],
      intermediario: ['Cesta com queijos artesanais e azeite premiado', 'Tábua de madeira nobre, avental estiloso ou moedor de café'],
      caprichado: ['Jantar em restaurante premiado com menu degustação', 'Aula de chef particular, adega climatizada ou faca profissional']
    },
    passeios: {
      economico: ['Tour por padarias, cafés e comidas de rua famosas', 'Noite de degustação caseira de queijos ou pizzas'],
      intermediario: ['Restaurante autoral, cervejaria artesanal ou rodízio especial', 'Aula prática de massas artesanais ou confeitaria'],
      caprichado: ['Menu degustação harmonizado com vinhos', 'Experiência em vinícola ou fazenda de café com almoço do chef']
    },
    hoteis: {
      economico: ['Pousada com ótimo café da manhã regional caseiro', 'Hotel bem localizado perto de mercados e feiras locais'],
      intermediario: ['Hotel boutique em polo gastronômico', 'Pousada próxima a rotas de café ou cervejarias'],
      caprichado: ['Resort gastronômico ou hotel com restaurante premiado', 'Vinícola-hotel com degustações privativas']
    },
    turismo: {
      economico: ['Mercados municipais e feiras de produtores locais', 'Bairros tradicionais de comida típica'],
      intermediario: ['Cervejarias artesanais, fazendas de café e docerias clássicas', 'Food halls e tours guiados de culinária'],
      caprichado: ['Rota de vinícolas com sommelier', 'Experiências gourmet exclusivas com reserva antecipada']
    }
  },
  geek: {
    label: 'Geek / Tech',
    icone: 'gamepad',
    buscaHotel: 'hotel moderno design tecnologia',
    buscaTurismo: 'museu ciencia tecnologia planetario escape room',
    presentes: {
      economico: ['Luminária LED temática, mousepad grande ou caneca criativa', 'Gift card de jogos ou livro de ficção científica'],
      intermediario: ['Teclado mecânico, mouse gamer ou jogo de tabuleiro moderno', 'LEGO de coleção, action figure ou hub USB multifuncional'],
      caprichado: ['Fone premium, monitor ultrawide ou console portátil', 'Cadeira ergonômica ou item de colecionador edição limitada']
    },
    passeios: {
      economico: ['Visita a livrarias, lojas de quadrinhos e eventos gratuitos', 'Maratona de filmes clássicos ou jogos cooperativos'],
      intermediario: ['Escape room temático ou fliperama retrô com amigos', 'Café com jogos de tabuleiro ou planetário'],
      caprichado: ['Arena de realidade virtual completa ou parque temático', 'Ingresso VIP para feira geek, comic con ou torneio de e-sports']
    },
    hoteis: {
      economico: ['Hotel prático com bom Wi-Fi e mesa confortável', 'Hostel temático ou moderno em região central'],
      intermediario: ['Hotel design com automação no quarto e TV smart grande', 'Apartamento equipado próximo a entretenimento'],
      caprichado: ['Hotel tecnológico premium com experiências imersivas', 'Suíte temática gamer ou de alto padrão']
    },
    turismo: {
      economico: ['Feiras de quadrinhos, sebos e bibliotecas modernas', 'Observação astronômica gratuita em parques ou clubes'],
      intermediario: ['Museus de ciência, tecnologia e planetários', 'Centros de realidade virtual e arcades'],
      caprichado: ['Exposições imersivas internacionais e parques de alta tecnologia', 'Roteiro completo por convenções e centros interativos']
    }
  },
  romantica: {
    label: 'Romântica',
    icone: 'heart',
    buscaHotel: 'hotel pousada romantica vista',
    buscaTurismo: 'centro historico teatro mirante por do sol',
    presentes: {
      economico: ['Carta escrita à mão, álbum de memórias impresso ou buquê simples', 'Moldura com foto marcante ou playlist com caixa surpresa'],
      intermediario: ['Perfume marcante, joia delicada ou relógio clássico', 'Ingressos para teatro, show acústico ou jantar especial'],
      caprichado: ['Viagem surpresa de fim de semana ou aliança/joia especial', 'Experiência privativa (jantar à beira d’água ou passeio de barco)']
    },
    passeios: {
      economico: ['Piquenique no fim de tarde assistindo ao pôr do sol', 'Caminhada por centro histórico com parada para sorvete'],
      intermediario: ['Jantar à luz de velas em bistrô aconchegante', 'Noite de teatro, jazz ao vivo ou exposição de arte'],
      caprichado: ['Passeio de barco ao pôr do sol com espumante', 'Jantar exclusivo em terraço panorâmico seguido de show']
    },
    hoteis: {
      economico: ['Pousada charmosa com jardim florido', 'Quarto decorado simples em bairro arborizado'],
      intermediario: ['Pousada na serra com lareira e vista para as montanhas', 'Hotel boutique central com café especial'],
      caprichado: ['Suíte romântica com varanda privativa e hidro', 'Resort exclusivo para casais com jantar incluso']
    },
    turismo: {
      economico: ['Mirantes ao pôr do sol e praças iluminadas à noite', 'Ruas históricas para caminhar a pé'],
      intermediario: ['Teatros clássicos, galerias e jardins históricos', 'Passeio de teleférico ou bondinho panorâmico'],
      caprichado: ['Cruzeiros ou voos panorâmicos ao entardecer', 'Roteiros românticos em cidades serranas ou litorâneas']
    }
  },
  criativa: {
    label: 'Criativa',
    icone: 'palette',
    buscaHotel: 'hotel design arte boutique criativo',
    buscaTurismo: 'museu arte galeria centro cultural feira artesanato',
    presentes: {
      economico: ['Sketchbook de qualidade, canetas finas ou tintas básicas', 'Peça de cerâmica artesanal ou pôster de artista independente'],
      intermediario: ['Oficina de cerâmica, aquarela ou fotografia', 'Disco de vinil, livro de arte/design ou luminária autoral'],
      caprichado: ['Câmera fotográfica, tablet para ilustração ou vitrola moderna', 'Obra de arte original ou curso completo de especialização criativa']
    },
    passeios: {
      economico: ['Caminhada fotográfica por ruas com murais e grafites', 'Feiras de artesanato, brechós e centros culturais gratuitos'],
      intermediario: ['Oficina de cerâmica, pintura em tela ou bordado', 'Visita a museu de arte contemporânea e café no local'],
      caprichado: ['Tour guiado em ateliês fechados com encontro com artistas', 'Festival de música, bienal ou workshop de fim de semana']
    },
    hoteis: {
      economico: ['Hostel cultural com decoração artística e áreas comuns', 'Apartamento boêmio perto de centros culturais'],
      intermediario: ['Hotel boutique com arquitetura e design autoral', 'Pousada charmosa cercada de arte e jardins'],
      caprichado: ['Hotel-galeria com curadoria de obras exclusivas', 'Casa de arquiteto para estadia inspiradora']
    },
    turismo: {
      economico: ['Ruas de arte urbana, grafites e centros culturais abertos', 'Feiras criativas e praças de artesanato'],
      intermediario: ['Museus de arte moderna, galerias independentes e cafés culturais', 'Roteiros arquitetônicos pelo centro da cidade'],
      caprichado: ['Visitas privativas a coleções e institutos de arte', 'Roteiros de design e festivais culturais selecionados']
    }
  },
  esportiva: {
    label: 'Esportiva',
    icone: 'trophy',
    buscaHotel: 'hotel resort academia piscina esportes',
    buscaTurismo: 'parque ciclovia estadio esportes ao ar livre',
    presentes: {
      economico: ['Corda de pular, meias de compressão ou garrafa térmica', 'Faixas elásticas de treino ou viseira leve'],
      intermediario: ['Fone Bluetooth resistente ao suor, tapete de yoga ou rolo miofascial', 'Inscrição em corrida de rua ou conjunto de treino de performance'],
      caprichado: ['Smartwatch esportivo com GPS ou tênis profissional', 'Bicicleta nova, prancha ou pacote para evento esportivo']
    },
    passeios: {
      economico: ['Corrida ou pedalada matinal seguida de café reforçado', 'Partida amistosa em quadra ou parque público'],
      intermediario: ['Aula experimental de beach tennis, padel ou stand-up paddle', 'Trilha desafiadora com parada para café ao ar livre'],
      caprichado: ['Ingresso para grande jogo, corrida de destino ou competição', 'Clínica esportiva de fim de semana (surf, tênis ou ciclismo)']
    },
    hoteis: {
      economico: ['Hotel prático perto de parque ou ciclovia', 'Pousada simples próxima à praia de surf ou trilhas'],
      intermediario: ['Hotel com boa academia e piscina com raia', 'Pousada voltada a ciclismo, trilha ou esportes náuticos'],
      caprichado: ['Resort esportivo com quadras, campos e personal trainer', 'Hotel de montanha ou praia premium para esportes de aventura']
    },
    turismo: {
      economico: ['Orlas, calçadões e parques com pista de corrida', 'Ciclovias panorâmicas gratuitas'],
      intermediario: ['Tours guiados em estádios e arenas esportivas', 'Represas ou praias estruturadas para caiaque e SUP'],
      caprichado: ['Experiência VIP em estádios ou autódromos', 'Rotas esportivas completas com apoio e guia especializado']
    }
  }
};

// Elementos da interface
const form = document.getElementById('form-lembrete');
const secaoForm = document.getElementById('secao-form');
const tituloForm = document.getElementById('titulo-form');
const btnSalvar = document.getElementById('btn-salvar');
const btnCancelarEdicao = document.getElementById('btn-cancelar-edicao');
const erroPersonalidade = document.getElementById('erro-personalidade');
const checkboxesPers = document.querySelectorAll('input[name="personalidade"]');

const listaEl = document.getElementById('lista-lembretes');
const contadorEl = document.getElementById('contador-lembretes');
const bannerEl = document.getElementById('banner-alertas');
const buscaEl = document.getElementById('busca-nome');
const filtroPeriodoEl = document.getElementById('filtro-periodo');
const filtroPersEl = document.getElementById('filtro-personalidade');
const filtroOrcEl = document.getElementById('filtro-orcamento');

const btnVistaLista = document.getElementById('btn-vista-lista');
const btnVistaCalendario = document.getElementById('btn-vista-calendario');
const painelLista = document.getElementById('painel-lista');
const painelCalendario = document.getElementById('painel-calendario');

const calTitulo = document.getElementById('cal-titulo');
const calGrade = document.getElementById('cal-grade');
const calDetalhesDia = document.getElementById('cal-detalhes-dia');
const calAnterior = document.getElementById('cal-anterior');
const calHoje = document.getElementById('cal-hoje');
const calProximo = document.getElementById('cal-proximo');
const toggleFeriados = document.getElementById('toggle-feriados');

const btnTema = document.getElementById('btn-tema');
const btnNotificacao = document.getElementById('btn-notificacao');
const btnExportar = document.getElementById('btn-exportar');
const btnImportar = document.getElementById('btn-importar');
const inputImportar = document.getElementById('input-importar');

// Modal Sugestões
const modal = document.getElementById('modal-sugestoes');
const modalTitulo = document.getElementById('modal-titulo');
const modalSubtitulo = document.getElementById('modal-subtitulo');
const modalConteudo = document.getElementById('modal-conteudo');
const modalFechar = document.getElementById('modal-fechar');
const abaSugBotoes = document.querySelectorAll('.aba-sug');
const orcamentoChips = document.querySelectorAll('.chip-orcamento');

// Modal Planejamento
const modalPlano = document.getElementById('modal-plano');
const planoTitulo = document.getElementById('plano-titulo');
const planoSubtitulo = document.getElementById('plano-subtitulo');
const planoConteudo = document.getElementById('plano-conteudo');
const planoFechar = document.getElementById('plano-fechar');
const abaPlanoBotoes = document.querySelectorAll('.aba-plano');

// Modal WhatsApp
const modalWhats = document.getElementById('modal-whatsapp');
const whatsTitulo = document.getElementById('whats-titulo');
const whatsSubtitulo = document.getElementById('whats-subtitulo');
const whatsTexto = document.getElementById('whats-texto');
const whatsDicaTel = document.getElementById('whats-dica-tel');
const whatsAbrir = document.getElementById('whats-abrir');
const whatsCopiar = document.getElementById('whats-copiar');
const whatsFechar = document.getElementById('whats-fechar');
const chipsTom = document.querySelectorAll('.chip-tom');

// Modal Backup
const modalBackup = document.getElementById('modal-backup');
const backupFechar = document.getElementById('backup-fechar');
const backupResumo = document.getElementById('backup-resumo');
const backupMesclar = document.getElementById('backup-mesclar');
const backupSubstituir = document.getElementById('backup-substituir');
const backupCancelar = document.getElementById('backup-cancelar');

const toastEl = document.getElementById('toast');

// Estado da aplicação
let lembretes = carregarLembretes();
let idEmEdicao = null;
let vistaAtual = 'lista';

let itemAtivoModal = null;
let abaAtiva = 'presentes';
let orcamentoModal = 'todos';

let idAtivoPlano = null;
let abaPlanoAtiva = 'checklist';

let itemAtivoWhats = null;
let tomWhatsAtivo = 'carinhosa';

let backupPendente = null;
let timerToast = null;

let mostrarFeriados = localStorage.getItem(CHAVE_FERIADOS) !== 'false';
const cacheFeriados = new Map();

const agora = new Date();
let calMesAtual = agora.getMonth();
let calAnoAtual = agora.getFullYear();
let diaSelecionado = {
  ano: agora.getFullYear(),
  mes: agora.getMonth(),
  dia: agora.getDate()
};

// --- Utilidades ---
function icone(nome, classe = '') {
  const cls = classe ? `ico ${classe}` : 'ico';
  return `<svg class="${cls}" aria-hidden="true"><use href="#ico-${nome}"></use></svg>`;
}

function gerarId() {
  return `${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;
}

function escaparHTML(texto) {
  return String(texto ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function mostrarToast(mensagem) {
  toastEl.textContent = mensagem;
  toastEl.classList.remove('escondido');
  clearTimeout(timerToast);
  timerToast = setTimeout(() => {
    toastEl.classList.add('escondido');
  }, 3200);
}

function formatarISOLocal(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function dataISOValida(str) {
  if (typeof str !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(str)) return false;
  const [ano, mes, dia] = str.split('-').map(Number);
  if (mes < 1 || mes > 12) return false;
  const maxDia = new Date(ano, mes, 0).getDate();
  return dia >= 1 && dia <= maxDia;
}

function criarDataRelativa(diasAFrente, anoBase = 1998) {
  const d = new Date();
  d.setDate(d.getDate() + diasAFrente);
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${anoBase}-${mm}-${dd}`;
}

// --- Feriados nacionais brasileiros e datas comemorativas ---
function calcularPascoa(ano) {
  const a = ano % 19;
  const b = Math.floor(ano / 100);
  const c = ano % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const mes = Math.floor((h + l - 7 * m + 114) / 31);
  const dia = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(ano, mes - 1, dia);
}

function somarDias(data, dias) {
  const r = new Date(data.getFullYear(), data.getMonth(), data.getDate());
  r.setDate(r.getDate() + dias);
  return r;
}

function nEsimoDomingo(ano, mesZeroIndex, n) {
  const primeiro = new Date(ano, mesZeroIndex, 1);
  const offset = (7 - primeiro.getDay()) % 7;
  return new Date(ano, mesZeroIndex, 1 + offset + (n - 1) * 7);
}

function obterFeriadosAno(ano) {
  if (cacheFeriados.has(ano)) return cacheFeriados.get(ano);

  const lista = [
    { mes: 0, dia: 1, nome: 'Confraternização Universal', tipo: 'Feriado nacional' },
    { mes: 2, dia: 8, nome: 'Dia da Mulher', tipo: 'Data comemorativa' },
    { mes: 3, dia: 21, nome: 'Tiradentes', tipo: 'Feriado nacional' },
    { mes: 4, dia: 1, nome: 'Dia do Trabalho', tipo: 'Feriado nacional' },
    { mes: 5, dia: 12, nome: 'Dia dos Namorados', tipo: 'Data comemorativa' },
    { mes: 8, dia: 7, nome: 'Independência do Brasil', tipo: 'Feriado nacional' },
    { mes: 9, dia: 12, nome: 'Nossa Senhora Aparecida / Dia das Crianças', tipo: 'Feriado nacional' },
    { mes: 10, dia: 2, nome: 'Finados', tipo: 'Feriado nacional' },
    { mes: 10, dia: 15, nome: 'Proclamação da República', tipo: 'Feriado nacional' },
    { mes: 10, dia: 20, nome: 'Dia da Consciência Negra', tipo: 'Feriado nacional' },
    { mes: 11, dia: 25, nome: 'Natal', tipo: 'Feriado nacional' }
  ];

  const pascoa = calcularPascoa(ano);
  const carnaval = somarDias(pascoa, -47);
  const sextaSanta = somarDias(pascoa, -2);
  const corpus = somarDias(pascoa, 60);
  const maes = nEsimoDomingo(ano, 4, 2);
  const pais = nEsimoDomingo(ano, 7, 2);

  [
    { data: carnaval, nome: 'Carnaval', tipo: 'Ponto facultativo' },
    { data: sextaSanta, nome: 'Sexta-feira Santa', tipo: 'Feriado nacional' },
    { data: pascoa, nome: 'Páscoa', tipo: 'Data comemorativa' },
    { data: corpus, nome: 'Corpus Christi', tipo: 'Ponto facultativo' },
    { data: maes, nome: 'Dia das Mães', tipo: 'Data comemorativa' },
    { data: pais, nome: 'Dia dos Pais', tipo: 'Data comemorativa' }
  ].forEach((ev) => {
    lista.push({
      mes: ev.data.getMonth(),
      dia: ev.data.getDate(),
      nome: ev.nome,
      tipo: ev.tipo
    });
  });

  cacheFeriados.set(ano, lista);
  return lista;
}

function feriadosDoDia(ano, mesZeroIndex, dia) {
  if (!mostrarFeriados) return [];
  return obterFeriadosAno(ano).filter((f) => f.mes === mesZeroIndex && f.dia === dia);
}

// --- Normalização e compatibilidade com versões anteriores ---
function normalizarItem(item) {
  if (!item || typeof item !== 'object') return null;
  const nome = String(item.nome || '').trim();
  const data = String(item.data || '').trim();
  if (!nome || !dataISOValida(data)) return null;

  let personalidades = [];
  if (Array.isArray(item.personalidades)) {
    personalidades = item.personalidades.filter((p) => Boolean(SUGESTOES[p]));
  } else if (typeof item.personalidade === 'string' && SUGESTOES[item.personalidade]) {
    personalidades = [item.personalidade];
  }
  personalidades = [...new Set(personalidades)];
  if (personalidades.length === 0) personalidades = ['caseira'];

  const orcamento = ORCAMENTOS[item.orcamento] ? item.orcamento : 'intermediario';
  const relacao = RELACOES[item.relacao] ? item.relacao : '';

  const checklist = Array.isArray(item.checklist)
    ? item.checklist
        .filter((t) => t && String(t.texto || '').trim())
        .map((t) => ({
          id: t.id ? String(t.id) : gerarId(),
          texto: String(t.texto).trim(),
          feito: Boolean(t.feito)
        }))
    : [];

  const historicoPresentes = Array.isArray(item.historicoPresentes)
    ? item.historicoPresentes
        .filter((h) => h && String(h.item || '').trim())
        .map((h) => ({
          id: h.id ? String(h.id) : gerarId(),
          ano: Number(h.ano) || new Date().getFullYear(),
          item: String(h.item).trim(),
          nota: String(h.nota || '').trim()
        }))
        .sort((a, b) => b.ano - a.ano)
    : [];

  return {
    id: item.id ? String(item.id) : gerarId(),
    nome,
    tipo: String(item.tipo || 'Aniversário').trim(),
    data,
    relacao,
    personalidades,
    orcamento,
    whatsapp: String(item.whatsapp || '').trim(),
    cidade: String(item.cidade || '').trim(),
    obs: String(item.obs || '').trim(),
    checklist,
    historicoPresentes
  };
}

function carregarLembretes() {
  const salvo = localStorage.getItem(CHAVE_STORAGE);
  if (salvo === null) {
    const iniciais = [
      {
        id: 'exemplo-1',
        nome: 'Maria (Exemplo)',
        tipo: 'Aniversário',
        data: criarDataRelativa(4, 1996),
        relacao: 'amizade',
        personalidades: ['gourmet', 'romantica'],
        orcamento: 'caprichado',
        whatsapp: '',
        cidade: 'Campos do Jordão, SP',
        obs: 'Ama café especial e fondue',
        checklist: [
          { id: 'ck-1', texto: 'Escolher presente ou cesta especial', feito: true },
          { id: 'ck-2', texto: 'Reservar cafeteria/restaurante', feito: false }
        ],
        historicoPresentes: [
          { id: 'hp-1', ano: new Date().getFullYear() - 1, item: 'Kit de cafés especiais', nota: 'Adorou o moído na hora' }
        ]
      },
      {
        id: 'exemplo-2',
        nome: 'Lucas (Exemplo)',
        tipo: 'Aniversário',
        data: criarDataRelativa(19, 1994),
        relacao: 'amizade',
        personalidades: ['aventureira', 'esportiva'],
        orcamento: 'economico',
        whatsapp: '',
        cidade: 'Brotas, SP',
        obs: 'Curte trilhas e cachoeiras',
        checklist: [],
        historicoPresentes: []
      }
    ];
    localStorage.setItem(CHAVE_STORAGE, JSON.stringify(iniciais));
    return iniciais;
  }

  try {
    const parsed = JSON.parse(salvo);
    if (!Array.isArray(parsed)) return [];
    const normalizados = parsed.map(normalizarItem).filter(Boolean);
    localStorage.setItem(CHAVE_STORAGE, JSON.stringify(normalizados));
    return normalizados;
  } catch {
    return [];
  }
}

function salvarLembretes() {
  localStorage.setItem(CHAVE_STORAGE, JSON.stringify(lembretes));
}

function diasAteProximo(dataStr) {
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  const [, mes, dia] = dataStr.split('-').map(Number);

  let alvo = new Date(hoje.getFullYear(), mes - 1, dia);
  if (mes === 2 && dia === 29 && alvo.getMonth() !== 1) {
    alvo = new Date(hoje.getFullYear(), 1, 28);
  }

  if (alvo < hoje) {
    const proxAno = hoje.getFullYear() + 1;
    alvo = new Date(proxAno, mes - 1, dia);
    if (mes === 2 && dia === 29 && alvo.getMonth() !== 1) {
      alvo = new Date(proxAno, 1, 28);
    }
  }

  return Math.round((alvo - hoje) / 86400000);
}

function ehMesmoDiaAnual(dataStr, ano, mesZeroIndex, dia) {
  const [, mes, d] = dataStr.split('-').map(Number);
  if (mes === mesZeroIndex + 1 && d === dia) return true;
  const bissexto = (ano % 4 === 0 && ano % 100 !== 0) || ano % 400 === 0;
  return !bissexto && mes === 2 && d === 29 && mesZeroIndex === 1 && dia === 28;
}

function formatarDataCurta(dataStr) {
  const [, mes, dia] = dataStr.split('-').map(Number);
  const d = new Date(2000, mes - 1, dia);
  return d.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' });
}

function calcularAnos(dataStr, diasRestantes) {
  const [ano] = dataStr.split('-').map(Number);
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  const proxData = new Date(hoje.getTime() + diasRestantes * 86400000);
  const diff = proxData.getFullYear() - ano;
  return diff > 0 ? diff : null;
}

function obterPersonalidadesMarcadas() {
  return [...checkboxesPers].filter((cb) => cb.checked).map((cb) => cb.value);
}

function definirPersonalidadesMarcadas(lista) {
  checkboxesPers.forEach((cb) => {
    cb.checked = lista.includes(cb.value);
  });
}

function resumoPlano(item) {
  const totalCk = item.checklist.length;
  const feitosCk = item.checklist.filter((c) => c.feito).length;
  const totalHist = item.historicoPresentes.length;
  const partes = [];
  if (totalCk > 0) partes.push({ icone: 'check-square', texto: `${feitosCk}/${totalCk}` });
  if (totalHist > 0) partes.push({ icone: 'gift', texto: `${totalHist} já dado${totalHist === 1 ? '' : 's'}` });
  return partes;
}

// --- Formulário (Adicionar / Editar) ---
function entrarModoEdicao(item) {
  idEmEdicao = item.id;
  document.getElementById('nome').value = item.nome;
  document.getElementById('tipo').value = item.tipo;
  document.getElementById('data').value = item.data;
  document.getElementById('relacao').value = item.relacao || '';
  document.getElementById('orcamento').value = item.orcamento;
  document.getElementById('whatsapp').value = item.whatsapp || '';
  document.getElementById('cidade').value = item.cidade || '';
  document.getElementById('obs').value = item.obs || '';
  definirPersonalidadesMarcadas(item.personalidades);
  erroPersonalidade.classList.add('escondido');

  tituloForm.textContent = `Editando: ${item.nome}`;
  btnSalvar.innerHTML = `${icone('save')} Salvar alterações`;
  btnCancelarEdicao.classList.remove('escondido');

  secaoForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
  document.getElementById('nome').focus();
}

function sairModoEdicao() {
  idEmEdicao = null;
  form.reset();
  document.getElementById('orcamento').value = 'intermediario';
  definirPersonalidadesMarcadas([]);
  erroPersonalidade.classList.add('escondido');

  tituloForm.textContent = 'Adicionar nova data';
  btnSalvar.innerHTML = `${icone('plus')} Salvar lembrete`;
  btnCancelarEdicao.classList.add('escondido');
}

// --- Banner, Lista e Calendário ---
function atualizarBanner() {
  const hojeItens = [];
  const proximosItens = [];

  lembretes.forEach((item) => {
    const dias = diasAteProximo(item.data);
    if (dias === 0) hojeItens.push(item);
    else if (dias <= 7) proximosItens.push({ item, dias });
  });

  if (hojeItens.length === 0 && proximosItens.length === 0) {
    bannerEl.classList.add('escondido');
    bannerEl.classList.remove('hoje');
    bannerEl.innerHTML = '';
    return;
  }

  bannerEl.classList.remove('escondido');

  if (hojeItens.length > 0) {
    bannerEl.classList.add('hoje');
    const nomes = hojeItens.map((i) => `${escaparHTML(i.nome)} (${escaparHTML(i.tipo)})`).join(', ');
    bannerEl.innerHTML = `<strong>${icone('cake')} É hoje!</strong> Prepare os parabéns para: ${nomes}. Clique no ícone ${icone('message')} nos cards para enviar mensagem no WhatsApp.`;
  } else {
    bannerEl.classList.remove('hoje');
    proximosItens.sort((a, b) => a.dias - b.dias);
    const resumo = proximosItens
      .map((p) => `${escaparHTML(p.item.nome)} (em ${p.dias} ${p.dias === 1 ? 'dia' : 'dias'})`)
      .join(' • ');
    bannerEl.innerHTML = `<strong>${icone('clock')} Datas chegando esta semana!</strong> ${resumo}`;
  }
}

function renderizarLista() {
  const termo = buscaEl.value.trim().toLowerCase();
  const periodo = filtroPeriodoEl.value;
  const persFiltro = filtroPersEl.value;
  const orcFiltro = filtroOrcEl.value;

  const filtrados = lembretes
    .map((item) => ({ ...item, dias: diasAteProximo(item.data) }))
    .filter((item) => {
      if (termo) {
        const alvo = `${item.nome} ${item.cidade || ''} ${item.obs || ''} ${RELACOES[item.relacao] || ''}`.toLowerCase();
        if (!alvo.includes(termo)) return false;
      }
      if (periodo !== 'todos' && item.dias > Number(periodo)) return false;
      if (persFiltro !== 'todas' && !item.personalidades.includes(persFiltro)) return false;
      if (orcFiltro !== 'todos' && item.orcamento !== orcFiltro) return false;
      return true;
    })
    .sort((a, b) => a.dias - b.dias);

  contadorEl.textContent =
    vistaAtual === 'lista'
      ? `${filtrados.length} ${filtrados.length === 1 ? 'data' : 'datas'}`
      : `${lembretes.length} ${lembretes.length === 1 ? 'data salva' : 'datas salvas'}`;

  if (filtrados.length === 0) {
    listaEl.innerHTML = `
      <div class="estado-vazio">
        Nenhuma data encontrada com esses filtros. Adicione um novo lembrete acima!
      </div>
    `;
    return;
  }

  listaEl.innerHTML = filtrados
    .map((item) => {
      const anos = calcularAnos(item.data, item.dias);
      const orc = ORCAMENTOS[item.orcamento] || ORCAMENTOS.intermediario;

      let conteudoDias = `Faltam ${item.dias} dias`;
      let classeDias = '';
      if (item.dias === 0) {
        conteudoDias = `${icone('cake')} É hoje!`;
        classeDias = 'hoje';
      } else if (item.dias === 1) {
        conteudoDias = 'Amanhã!';
        classeDias = 'breve';
      } else if (item.dias <= 7) {
        classeDias = 'breve';
      }

      const infoAnos = anos
        ? item.tipo === 'Aniversário'
          ? ` • Fará ${anos} ${anos === 1 ? 'ano' : 'anos'}`
          : ` • ${anos} ${anos === 1 ? 'ano' : 'anos'}`
        : '';

      const relTexto = RELACOES[item.relacao] ? ` • ${RELACOES[item.relacao]}` : '';

      const tagsPers = item.personalidades
        .map((p) => {
          const perfil = SUGESTOES[p];
          return perfil ? `<span class="tag-pill">${icone(perfil.icone)} ${escaparHTML(perfil.label)}</span>` : '';
        })
        .join('');

      const badgesPlano = resumoPlano(item)
        .map((b) => `<span class="tag-pill tag-progresso">${icone(b.icone)} ${escaparHTML(b.texto)}</span>`)
        .join('');

      return `
        <article class="item-lembrete">
          <div class="item-topo">
            <div>
              <div class="item-nome">${escaparHTML(item.nome)}</div>
              <div class="item-tipo">${escaparHTML(item.tipo)}${escaparHTML(relTexto)}</div>
            </div>
            <span class="badge-dias ${classeDias}">${conteudoDias}</span>
          </div>

          <div class="tags-lista">
            ${tagsPers}
            <span class="tag-pill tag-orcamento">${icone(orc.icone)} ${escaparHTML(orc.label)}</span>
            ${badgesPlano}
          </div>

          <div class="item-info">
            <div class="item-info-linha">${icone('calendar')} <span>${formatarDataCurta(item.data)}${infoAnos}</span></div>
            ${item.cidade ? `<div class="item-info-linha">${icone('map-pin')} <span>${escaparHTML(item.cidade)}</span></div>` : ''}
            ${item.obs ? `<div class="item-obs">"${escaparHTML(item.obs)}"</div>` : ''}
          </div>

          <div class="item-acoes">
            <button class="btn-sugestoes" type="button" data-acao="sugestoes" data-id="${escaparHTML(item.id)}">
              ${icone('sparkles')} Sugestões
            </button>
            <button class="btn-acao-menor" type="button" data-acao="plano" data-id="${escaparHTML(item.id)}" title="Checklist e presentes já dados">
              ${icone('clipboard')} Plano
            </button>
            <button class="btn-acao-menor btn-acao-whats" type="button" data-acao="whatsapp" data-id="${escaparHTML(item.id)}" title="Gerar mensagem para WhatsApp" aria-label="Gerar mensagem para WhatsApp">
              ${icone('message')}
            </button>
            <button class="btn-acao-menor" type="button" data-acao="editar" data-id="${escaparHTML(item.id)}" title="Editar lembrete" aria-label="Editar lembrete">
              ${icone('edit')}
            </button>
            <button class="btn-acao-menor" type="button" data-acao="ics" data-id="${escaparHTML(item.id)}" title="Adicionar ao Google Agenda / Celular" aria-label="Adicionar à agenda">
              ${icone('calendar-plus')}
            </button>
            <button class="btn-acao-menor btn-excluir" type="button" data-acao="excluir" data-id="${escaparHTML(item.id)}" title="Excluir lembrete" aria-label="Excluir lembrete">
              ${icone('trash')}
            </button>
          </div>
        </article>
      `;
    })
    .join('');
}

function renderizarCalendario() {
  const tituloData = new Date(calAnoAtual, calMesAtual, 1);
  calTitulo.textContent = tituloData.toLocaleDateString('pt-BR', {
    month: 'long',
    year: 'numeric'
  });

  const primeiroDiaSemana = tituloData.getDay();
  const totalDiasMes = new Date(calAnoAtual, calMesAtual + 1, 0).getDate();
  const hoje = new Date();

  let html = '';
  for (let i = 0; i < primeiroDiaSemana; i++) {
    html += '<div class="cal-celula vazia" aria-hidden="true"></div>';
  }

  for (let dia = 1; dia <= totalDiasMes; dia++) {
    const eventosDia = lembretes.filter((item) =>
      ehMesmoDiaAnual(item.data, calAnoAtual, calMesAtual, dia)
    );
    const feriadosDia = feriadosDoDia(calAnoAtual, calMesAtual, dia);

    const ehHoje =
      hoje.getFullYear() === calAnoAtual &&
      hoje.getMonth() === calMesAtual &&
      hoje.getDate() === dia;
    const selecionado =
      diaSelecionado &&
      diaSelecionado.ano === calAnoAtual &&
      diaSelecionado.mes === calMesAtual &&
      diaSelecionado.dia === dia;

    const todosChips = [
      ...feriadosDia.map((f) => ({ texto: f.nome, feriado: true })),
      ...eventosDia.map((ev) => ({ texto: ev.nome, feriado: false }))
    ];

    const chips = todosChips
      .slice(0, 2)
      .map(
        (c) =>
          `<span class="cal-chip ${c.feriado ? 'cal-chip-feriado' : ''}" title="${escaparHTML(c.texto)}">${escaparHTML(c.texto)}</span>`
      )
      .join('');
    const mais = todosChips.length > 2 ? `<span class="cal-mais">+${todosChips.length - 2}</span>` : '';

    html += `
      <button
        type="button"
        class="cal-celula ${ehHoje ? 'hoje' : ''} ${selecionado ? 'selecionada' : ''}"
        data-dia="${dia}"
        aria-label="Dia ${dia}${eventosDia.length ? `, ${eventosDia.length} lembrete(s)` : ''}${feriadosDia.length ? `, ${feriadosDia[0].nome}` : ''}"
      >
        <span class="cal-numero">${dia}</span>
        <div class="cal-eventos">${chips}${mais}</div>
      </button>
    `;
  }

  calGrade.innerHTML = html;
  renderizarDetalhesDia();
}

function renderizarDetalhesDia() {
  if (!diaSelecionado) {
    calDetalhesDia.innerHTML = '<p class="dica-modal">Clique em um dia do calendário para ver feriados, lembretes ou adicionar uma nova data.</p>';
    return;
  }

  const { ano, mes, dia } = diaSelecionado;
  const dataObj = new Date(ano, mes, dia);
  const dataFormatada = dataObj.toLocaleDateString('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
  const iso = formatarISOLocal(dataObj);
  const eventos = lembretes.filter((item) => ehMesmoDiaAnual(item.data, ano, mes, dia));
  const feriados = feriadosDoDia(ano, mes, dia);

  const feriadosHTML =
    feriados.length > 0
      ? `<div class="cal-feriados-dia">
          ${feriados
            .map((f) => `<span class="feriado-badge">${icone('flag')} ${escaparHTML(f.nome)} (${escaparHTML(f.tipo)})</span>`)
            .join('')}
        </div>`
      : '';

  if (eventos.length === 0) {
    calDetalhesDia.innerHTML = `
      <div class="cal-detalhes-topo">
        <h4>${escaparHTML(dataFormatada)}</h4>
        <button type="button" class="btn-acao-menor" data-acao="nova-data" data-iso="${iso}">
          ${icone('plus')} Adicionar data neste dia
        </button>
      </div>
      ${feriadosHTML}
      <p class="dica-modal">Nenhum lembrete pessoal salvo para este dia.</p>
    `;
    return;
  }

  calDetalhesDia.innerHTML = `
    <div class="cal-detalhes-topo">
      <h4>${escaparHTML(dataFormatada)} (${eventos.length})</h4>
      <button type="button" class="btn-acao-menor" data-acao="nova-data" data-iso="${iso}">
        ${icone('plus')} Nova data aqui
      </button>
    </div>
    ${feriadosHTML}
    <div class="cal-lista-dia">
      ${eventos
        .map((item) => {
          const orc = ORCAMENTOS[item.orcamento] || ORCAMENTOS.intermediario;
          const perfisHTML = item.personalidades
            .map((p) => {
              const perfil = SUGESTOES[p];
              return perfil
                ? `<span class="inline-ico">${icone(perfil.icone)} ${escaparHTML(perfil.label)}</span>`
                : '';
            })
            .filter(Boolean)
            .join('<span>•</span>');
          return `
            <div class="cal-item-dia">
              <div>
                <strong>${escaparHTML(item.nome)}</strong> — ${escaparHTML(item.tipo)}
                <div class="item-tipo item-sub-meta">
                  ${perfisHTML}
                  <span>|</span>
                  <span class="inline-ico">${icone(orc.icone)} ${escaparHTML(orc.label)}</span>
                </div>
              </div>
              <div class="cal-item-dia-acoes">
                <button class="btn-sugestoes" type="button" data-acao="sugestoes" data-id="${escaparHTML(item.id)}">
                  ${icone('sparkles')} Sugestões
                </button>
                <button class="btn-acao-menor" type="button" data-acao="plano" data-id="${escaparHTML(item.id)}" title="Checklist e histórico" aria-label="Checklist e histórico">
                  ${icone('clipboard')}
                </button>
                <button class="btn-acao-menor btn-acao-whats" type="button" data-acao="whatsapp" data-id="${escaparHTML(item.id)}" title="WhatsApp" aria-label="Mensagem no WhatsApp">
                  ${icone('message')}
                </button>
                <button class="btn-acao-menor" type="button" data-acao="editar" data-id="${escaparHTML(item.id)}" title="Editar" aria-label="Editar">
                  ${icone('edit')}
                </button>
                <button class="btn-acao-menor" type="button" data-acao="ics" data-id="${escaparHTML(item.id)}" title="Agenda" aria-label="Adicionar à agenda">
                  ${icone('calendar-plus')}
                </button>
                <button class="btn-acao-menor btn-excluir" type="button" data-acao="excluir" data-id="${escaparHTML(item.id)}" title="Excluir" aria-label="Excluir">
                  ${icone('trash')}
                </button>
              </div>
            </div>
          `;
        })
        .join('')}
    </div>
  `;
}

function renderizarTudo() {
  atualizarBanner();
  renderizarLista();
  renderizarCalendario();
}

function trocarVista(vista) {
  vistaAtual = vista;
  const ehLista = vista === 'lista';
  btnVistaLista.classList.toggle('ativa', ehLista);
  btnVistaLista.setAttribute('aria-selected', String(ehLista));
  btnVistaCalendario.classList.toggle('ativa', !ehLista);
  btnVistaCalendario.setAttribute('aria-selected', String(!ehLista));
  painelLista.classList.toggle('escondido', !ehLista);
  painelCalendario.classList.toggle('escondido', ehLista);
  renderizarTudo();
}

// --- Modal de Sugestões ---
function abrirModal(item) {
  itemAtivoModal = item;
  const orc = ORCAMENTOS[item.orcamento] || ORCAMENTOS.intermediario;
  const perfisHTML = item.personalidades
    .map((p) => {
      const perfil = SUGESTOES[p];
      return perfil
        ? `<span class="inline-ico">${icone(perfil.icone)} ${escaparHTML(perfil.label)}</span>`
        : '';
    })
    .filter(Boolean)
    .join('<span>+</span>');
  const cidadeHTML = item.cidade ? `<span>•</span><span>Destino: ${escaparHTML(item.cidade)}</span>` : '';

  modalTitulo.textContent = `Sugestões para ${item.nome}`;
  modalSubtitulo.innerHTML = `${perfisHTML}<span>•</span><span class="inline-ico">${icone(orc.icone)} ${escaparHTML(orc.label)}</span>${cidadeHTML}`;
  abaAtiva = 'presentes';
  orcamentoModal = item.orcamento;
  renderizarAbaModal();
  modal.classList.remove('escondido');
}

function fecharModal() {
  modal.classList.add('escondido');
  itemAtivoModal = null;
}

function renderizarAbaModal() {
  if (!itemAtivoModal) return;

  abaSugBotoes.forEach((btn) => {
    btn.classList.toggle('ativa', btn.dataset.aba === abaAtiva);
  });

  orcamentoChips.forEach((chip) => {
    chip.classList.toggle('ativo', chip.dataset.orcamento === orcamentoModal);
  });

  const chavesOrc = orcamentoModal === 'todos' ? ['economico', 'intermediario', 'caprichado'] : [orcamentoModal];
  const itensSugestao = [];

  itemAtivoModal.personalidades.forEach((chavePers) => {
    const perfil = SUGESTOES[chavePers];
    if (!perfil || !perfil[abaAtiva]) return;

    chavesOrc.forEach((chaveOrc) => {
      const ideias = perfil[abaAtiva][chaveOrc] || [];
      ideias.forEach((texto) => {
        itensSugestao.push({
          texto,
          perfilIcone: perfil.icone,
          perfilLabel: perfil.label,
          orcIcone: ORCAMENTOS[chaveOrc].icone,
          orcLabel: ORCAMENTOS[chaveOrc].label
        });
      });
    });
  });

  const cidade = itemAtivoModal.cidade ? itemAtivoModal.cidade.trim() : '';
  const nomesPerfis = itemAtivoModal.personalidades
    .map((p) => SUGESTOES[p]?.label || '')
    .filter(Boolean)
    .join(' ');
  const termoOrc = orcamentoModal !== 'todos' ? ORCAMENTOS[orcamentoModal].busca : '';

  const links = [];
  if (abaAtiva === 'hoteis') {
    const termosHotel = itemAtivoModal.personalidades
      .map((p) => SUGESTOES[p]?.buscaHotel || '')
      .slice(0, 2)
      .join(' ');
    const query = `${termosHotel} ${termoOrc} ${cidade ? `em ${cidade}` : ''}`.trim();
    links.push({
      icone: 'search',
      href: `https://www.google.com/search?q=${encodeURIComponent(query)}`,
      label: `Buscar hotéis${cidade ? ` em ${cidade}` : ''}`
    });
  } else if (abaAtiva === 'turismo') {
    const termosTur = itemAtivoModal.personalidades
      .map((p) => SUGESTOES[p]?.buscaTurismo || '')
      .slice(0, 2)
      .join(' ');
    const query = `${termosTur} ${cidade ? `em ${cidade}` : ''}`.trim();
    links.push({
      icone: 'map',
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`,
      label: `Ver no Google Maps${cidade ? ` (${cidade})` : ''}`
    });
  } else if (abaAtiva === 'presentes') {
    const query = `ideias de presente ${nomesPerfis} ${termoOrc}`.trim();
    links.push({
      icone: 'shopping-bag',
      href: `https://www.google.com/search?q=${encodeURIComponent(query)}`,
      label: 'Buscar opções de presentes'
    });
  } else if (abaAtiva === 'passeios') {
    const query = cidade
      ? `o que fazer em ${cidade} ${nomesPerfis}`
      : `ideias de passeio ${nomesPerfis} ${termoOrc}`;
    const url = cidade
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
      : `https://www.google.com/search?q=${encodeURIComponent(query)}`;
    links.push({
      icone: cidade ? 'map-pin' : 'search',
      href: url,
      label: cidade ? `Explorar passeios em ${cidade}` : 'Buscar ideias de passeios'
    });
  }

  const prefixoPlano = {
    presentes: 'Presente',
    passeios: 'Passeio',
    hoteis: 'Hospedagem',
    turismo: 'Visitar'
  }[abaAtiva] || 'Ideia';

  modalConteudo.innerHTML = `
    <ul>
      ${itensSugestao
        .map(
          (s) => `
        <li class="sugestao-item">
          <div class="sugestao-corpo">
            <div class="sugestao-badges">
              <span class="badge-mini">${icone(s.perfilIcone)} ${escaparHTML(s.perfilLabel)}</span>
              <span class="badge-mini badge-mini-orc">${icone(s.orcIcone)} ${escaparHTML(s.orcLabel)}</span>
            </div>
            <span>${escaparHTML(s.texto)}</span>
          </div>
          <button
            type="button"
            class="btn-mini-add"
            data-acao-sug="add-checklist"
            data-texto="${escaparHTML(`${prefixoPlano}: ${s.texto}`)}"
            title="Adicionar ao checklist desta pessoa"
          >
            ${icone('plus')} Checklist
          </button>
        </li>
      `
        )
        .join('')}
    </ul>
    <div class="links-busca">
      ${links
        .map(
          (l) =>
            `<a class="link-busca" href="${l.href}" target="_blank" rel="noopener noreferrer">${icone(l.icone)} ${escaparHTML(l.label)}</a>`
        )
        .join('')}
    </div>
    ${
      !cidade && (abaAtiva === 'hoteis' || abaAtiva === 'turismo')
        ? '<p class="dica-modal">Dica: edite o lembrete e preencha "Cidade ou destino" para abrir buscas já na região desejada.</p>'
        : ''
    }
  `;
}

modalConteudo.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-acao-sug="add-checklist"]');
  if (!btn || !itemAtivoModal) return;

  const alvo = lembretes.find((i) => i.id === itemAtivoModal.id);
  if (!alvo) return;

  const texto = btn.dataset.texto;
  if (alvo.checklist.some((c) => c.texto.toLowerCase() === texto.toLowerCase())) {
    mostrarToast('Essa ideia já está no checklist!');
    return;
  }

  alvo.checklist.push({ id: gerarId(), texto, feito: false });
  salvarLembretes();
  renderizarLista();
  mostrarToast('Adicionado ao checklist!');
});

// --- Modal de Planejamento (Checklist + Histórico de Presentes) ---
function abrirModalPlano(item) {
  idAtivoPlano = item.id;
  abaPlanoAtiva = 'checklist';
  planoTitulo.textContent = `Planejamento: ${item.nome}`;
  planoSubtitulo.textContent = `${item.tipo} • ${formatarDataCurta(item.data)}`;
  renderizarPlano();
  modalPlano.classList.remove('escondido');
}

function fecharModalPlano() {
  modalPlano.classList.add('escondido');
  idAtivoPlano = null;
}

function renderizarPlano() {
  const item = lembretes.find((i) => i.id === idAtivoPlano);
  if (!item) return;

  abaPlanoBotoes.forEach((btn) => {
    btn.classList.toggle('ativa', btn.dataset.abaPlano === abaPlanoAtiva);
  });

  if (abaPlanoAtiva === 'checklist') {
    const total = item.checklist.length;
    const feitos = item.checklist.filter((c) => c.feito).length;
    const pct = total > 0 ? Math.round((feitos / total) * 100) : 0;

    const barraHTML =
      total > 0
        ? `
          <div class="barra-progresso-wrap">
            <div class="barra-progresso-texto">
              <span>Progresso da preparação</span>
              <span><strong>${feitos}/${total}</strong> (${pct}%)</span>
            </div>
            <div class="barra-progresso-trilha">
              <div class="barra-progresso-cheia" style="width:${pct}%"></div>
            </div>
          </div>
        `
        : '';

    const listaHTML =
      total === 0
        ? `
          <div class="plano-vazio">
            <p>Nenhuma tarefa ainda. Adicione algo acima ou crie um checklist rápido:</p>
            <button type="button" class="btn-acao-menor btn-gerar-padrao" data-acao-plano="gerar-padrao">
              ${icone('zap')} Criar checklist padrão
            </button>
          </div>
        `
        : `
          <ul>
            ${item.checklist
              .map(
                (t) => `
              <li class="checklist-item ${t.feito ? 'feito' : ''}">
                <label class="checklist-label">
                  <input type="checkbox" data-check-id="${escaparHTML(t.id)}" ${t.feito ? 'checked' : ''}>
                  <span class="checklist-texto">${escaparHTML(t.texto)}</span>
                </label>
                <button type="button" class="btn-remover-mini" data-acao-plano="rem-check" data-check-id="${escaparHTML(t.id)}" title="Remover tarefa" aria-label="Remover tarefa">
                  ${icone('x')}
                </button>
              </li>
            `
              )
              .join('')}
          </ul>
        `;

    planoConteudo.innerHTML = `
      <form id="form-checklist" class="form-inline-plano">
        <input type="text" id="input-nova-tarefa" placeholder="Ex.: Comprar presente, reservar restaurante..." required>
        <button type="submit" class="btn-principal btn-sem-margem">${icone('plus')} Adicionar</button>
      </form>
      ${barraHTML}
      ${listaHTML}
    `;
  } else {
    const anoAtual = new Date().getFullYear();
    const listaHTML =
      item.historicoPresentes.length === 0
        ? '<div class="plano-vazio">Nenhum presente registrado ainda. Anote aqui para nunca repetir presente em outros anos!</div>'
        : `
          <ul>
            ${item.historicoPresentes
              .map(
                (h) => `
              <li class="historico-item">
                <div class="historico-info">
                  <span class="historico-ano">Ano ${escaparHTML(h.ano)}</span>
                  <strong>${escaparHTML(h.item)}</strong>
                  ${h.nota ? `<span class="historico-nota">"${escaparHTML(h.nota)}"</span>` : ''}
                </div>
                <button type="button" class="btn-remover-mini" data-acao-plano="rem-hist" data-hist-id="${escaparHTML(h.id)}" title="Remover registro" aria-label="Remover registro">
                  ${icone('x')}
                </button>
              </li>
            `
              )
              .join('')}
          </ul>
        `;

    planoConteudo.innerHTML = `
      <form id="form-historico">
        <div class="form-historico-grid">
          <input type="number" id="hist-ano" min="1950" max="2100" value="${anoAtual}" required aria-label="Ano">
          <input type="text" id="hist-item" placeholder="O que você deu? Ex.: Livro de receitas" required>
          <input type="text" id="hist-nota" class="hist-nota" placeholder="Reação / observação (opcional)">
        </div>
        <button type="submit" class="btn-principal btn-sem-margem btn-submit-hist">${icone('plus')} Registrar presente</button>
      </form>
      ${listaHTML}
    `;
  }
}

planoConteudo.addEventListener('submit', (e) => {
  e.preventDefault();
  const item = lembretes.find((i) => i.id === idAtivoPlano);
  if (!item) return;

  if (e.target.id === 'form-checklist') {
    const input = document.getElementById('input-nova-tarefa');
    const texto = input.value.trim();
    if (!texto) return;
    item.checklist.push({ id: gerarId(), texto, feito: false });
    salvarLembretes();
    renderizarPlano();
    renderizarLista();
  } else if (e.target.id === 'form-historico') {
    const ano = Number(document.getElementById('hist-ano').value) || new Date().getFullYear();
    const presente = document.getElementById('hist-item').value.trim();
    const nota = document.getElementById('hist-nota').value.trim();
    if (!presente) return;
    item.historicoPresentes.push({ id: gerarId(), ano, item: presente, nota });
    item.historicoPresentes.sort((a, b) => b.ano - a.ano);
    salvarLembretes();
    renderizarPlano();
    renderizarLista();
    mostrarToast('Presente salvo no histórico!');
  }
});

planoConteudo.addEventListener('change', (e) => {
  if (!e.target.matches('input[data-check-id]')) return;
  const item = lembretes.find((i) => i.id === idAtivoPlano);
  if (!item) return;
  const tarefa = item.checklist.find((t) => t.id === e.target.dataset.checkId);
  if (!tarefa) return;
  tarefa.feito = e.target.checked;
  salvarLembretes();
  renderizarPlano();
  renderizarLista();
});

planoConteudo.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-acao-plano]');
  if (!btn) return;
  const item = lembretes.find((i) => i.id === idAtivoPlano);
  if (!item) return;

  const acao = btn.dataset.acaoPlano;
  if (acao === 'gerar-padrao') {
    const padroes = [
      'Escolher presente ou lembrancinha',
      'Comprar / encomendar com antecedência',
      item.cidade ? `Confirmar passeio ou reserva em ${item.cidade}` : 'Planejar passeio ou comemoração',
      'Enviar mensagem de parabéns'
    ];
    padroes.forEach((texto) => item.checklist.push({ id: gerarId(), texto, feito: false }));
    salvarLembretes();
    renderizarPlano();
    renderizarLista();
  } else if (acao === 'rem-check') {
    item.checklist = item.checklist.filter((t) => t.id !== btn.dataset.checkId);
    salvarLembretes();
    renderizarPlano();
    renderizarLista();
  } else if (acao === 'rem-hist') {
    item.historicoPresentes = item.historicoPresentes.filter((h) => h.id !== btn.dataset.histId);
    salvarLembretes();
    renderizarPlano();
    renderizarLista();
  }
});

// --- Modal de Mensagem no WhatsApp ---
function primeiroNome(nome) {
  return String(nome || '')
    .replace(/\(exemplo\)/gi, '')
    .trim()
    .split(/\s+/)[0] || 'você';
}

function gerarMensagemWhatsApp(item, tom) {
  const nome = primeiroNome(item.nome);
  const tipo = item.tipo;
  const ehAmor = item.relacao === 'amor';

  if (tipo === 'Namoro / Casamento') {
    return {
      carinhosa: `Feliz mais um ano juntos, ${nome}! Cada momento ao seu lado faz tudo valer a pena. Obrigado(a) pelo carinho, parceria e risadas. Que venham muitos outros capítulos incríveis para nós!`,
      divertida: `Olha só, ${nome}, sobrevivemos a mais um ano juntos — e com louvor! Feliz nossa data especial! Hoje a comemoração é obrigatória (e a sobremesa também)!`,
      curta: `Feliz nosso dia, ${nome}! Te amo demais e obrigado(a) por tudo!`,
      respeitosa: `Feliz aniversário de união, ${nome}. Que este novo ciclo seja repleto de saúde, cumplicidade e boas conquistas para nós.`
    }[tom];
  }

  if (tipo === 'Amizade') {
    return {
      carinhosa: `${nome}, passando para lembrar o quanto sua amizade faz diferença na minha vida! Obrigado(a) por estar sempre por perto. Feliz nosso dia especial!`,
      divertida: `Atenção, ${nome}: hoje é oficialmente o dia de comemorar que você tem a sorte de me ter como amigo(a)! Bora marcar algo logo!`,
      curta: `Feliz dia especial, ${nome}! Valeu demais pela amizade de sempre!`,
      respeitosa: `Olá, ${nome}! Passando para desejar um excelente dia e agradecer pela sua parceria e consideração.`
    }[tom];
  }

  if (tipo === 'Data Especial') {
    return {
      carinhosa: `Oi, ${nome}! Hoje é um dia muito especial e eu não poderia deixar passar sem te desejar tudo de mais bonito, paz, saúde e alegria!`,
      divertida: `Dia especial na área, ${nome}! Bora aproveitar bastante e celebrar do jeito que você merece!`,
      curta: `Feliz data especial, ${nome}! Tudo de bom para você hoje e sempre!`,
      respeitosa: `Olá, ${nome}! Desejo que esta data especial seja marcada por alegria, saúde e ótimos momentos.`
    }[tom];
  }

  // Aniversário (padrão)
  const extraAmor = ehAmor ? ' Te amo muito!' : '';
  return {
    carinhosa: `Feliz aniversário, ${nome}! Que este novo ciclo traga muita saúde, paz, sonhos realizados e momentos inesquecíveis.${extraAmor} Aproveite muito o seu dia!`,
    divertida: `Parabéns, ${nome}! Mais um ano de vida desbloqueado com sucesso! Que não falte bolo, risada boa e motivo para comemorar hoje!`,
    curta: `Feliz aniversário, ${nome}! Muita saúde, alegria e sucesso no seu novo ciclo!${extraAmor}`,
    respeitosa: `Parabéns pelo seu aniversário, ${nome}! Desejo muita saúde, realizações e sucesso neste novo ano de vida.`
  }[tom];
}