import { CatalogFilterSlug, Product } from '../types';

export const STORE_INFO = {
  name: 'Multimídia',
  fullName: 'Multimídia Eletrônicos',
  city: 'Patrocínio, MG',
  address: 'Av. Faria Pereira, 2211 — Centro, Patrocínio - MG',
  cep: 'CEP 38740-024',
  phone: '(34) 3831-4250',
  whatsappDisplay: '(34) 98882-6336',
  whatsappNumber: '5534988826336',
  instagramHandle: '@multimidiaeletronicos',
  instagramUrl: 'https://www.instagram.com/multimidiaeletronicos/',
  hours: 'Seg a Sex: 08h30 às 18h30 • Sáb: 08h30 às 13h00',
  ctaBenefits: [
    'Teste na hora na loja física em Patrocínio',
    'Reserve pelo WhatsApp e retire no balcão',
    'Garantia real e atendimento direto no WhatsApp',
  ],
};

export const STOREFRONT_CHIPS = [
  { label: 'Acessórios', slug: 'acessorios' as CatalogFilterSlug },
  { label: 'Presentes', slug: 'presentes' as CatalogFilterSlug },
  { label: 'Utilidades', slug: 'utilidades' as CatalogFilterSlug },
  { label: 'Ofertas', slug: 'ofertas' as CatalogFilterSlug },
];

export const CATALOG_CATEGORIES: Array<{
  slug: CatalogFilterSlug;
  title: string;
  subtitle: string;
}> = [
  {
    slug: 'todos',
    title: 'Todos os produtos',
    subtitle: 'Toda a vitrine de acessórios, áudio, presentes e utilidades.',
  },
  {
    slug: 'novidade',
    title: 'Novidades',
    subtitle: 'Lançamentos recém-chegados na loja de Patrocínio.',
  },
  {
    slug: 'fones',
    title: 'Fones & Áudio',
    subtitle: 'Fones TWS, headphones ANC e caixas Bluetooth potentes.',
  },
  {
    slug: 'presentes',
    title: 'Presentes',
    subtitle: 'Opções criativas e tecnológicas prontas para surpreender.',
  },
  {
    slug: 'carregadores',
    title: 'Carregadores & Cabos',
    subtitle: 'Fontes turbo GaN, cabos reforçados e power banks magnéticos.',
  },
  {
    slug: 'smartwatches',
    title: 'Smartwatches',
    subtitle: 'Relógios inteligentes AMOLED para treino, trabalho e dia a dia.',
  },
  {
    slug: 'utilidades',
    title: 'Utilidades',
    subtitle: 'Itens térmicos, luminárias e praticidade para casa ou carro.',
  },
  {
    slug: 'ofertas',
    title: 'Ofertas',
    subtitle: 'Preços especiais por tempo limitado na Multimídia.',
  },
];

export const BENTO_HIGHLIGHTS: Array<{
  slug: CatalogFilterSlug;
  title: string;
  eyebrow: string;
  image: string;
  gridClass: string;
}> = [
  {
    slug: 'novidade',
    title: 'Novidade',
    eyebrow: 'Lançamentos',
    image: '/images/bento-novidade.jpg',
    gridClass: 'md:col-span-6 lg:col-span-5 lg:row-span-2',
  },
  {
    slug: 'fones',
    title: 'Fones',
    eyebrow: 'Áudio & TWS',
    image: '/images/bento-fones.jpg',
    gridClass: 'md:col-span-3 lg:col-span-4 lg:row-span-1',
  },
  {
    slug: 'presentes',
    title: 'Presentes',
    eyebrow: 'Criativos',
    image: '/images/bento-presentes.jpg',
    gridClass: 'md:col-span-3 lg:col-span-3 lg:row-span-2',
  },
  {
    slug: 'carregadores',
    title: 'Carregadores',
    eyebrow: 'Energia Turbo',
    image: '/images/prod-carregador-gan.jpg',
    gridClass: 'md:col-span-3 lg:col-span-4 lg:row-span-1',
  },
  {
    slug: 'smartwatches',
    title: 'Smartwatches',
    eyebrow: 'Linha Fit & AMOLED',
    image: '/images/prod-smartwatch.jpg',
    gridClass: 'md:col-span-3 lg:col-span-7 lg:row-span-1',
  },
  {
    slug: 'utilidades',
    title: 'Utilidades',
    eyebrow: 'Casa & Dia a Dia',
    image: '/images/hero-presente.jpg',
    gridClass: 'md:col-span-6 lg:col-span-5 lg:row-span-1',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'fone-tws-pro',
    slug: 'fone-bluetooth-tws-pro-anc',
    name: 'Fone Bluetooth TWS Pro ANC',
    price: 139.9,
    originalPrice: 179.9,
    category: 'Acessórios',
    tags: ['acessorios', 'ofertas', 'fones', 'novidade'],
    image: '/images/prod-fone-tws.jpg',
    gallery: ['/images/prod-fone-tws.jpg', '/images/hero-acessorio.jpg'],
    unit: 'unidade',
    shortDescription:
      'Cancelamento ativo de ruído, estojo com carga rápida USB-C e até 28 horas de autonomia combinada.',
    description:
      'Projetado para entregar som limpo, graves encorpados e isolamento acústico no trânsito, trabalho ou academia. O estojo compacto conta com indicador LED frontal e carregamento rápido USB-C para nunca deixar você sem música.',
    options: {
      label: 'Acabamento',
      values: ['Preto Fosco', 'Grafite Metálico'],
    },
    specs: [
      { label: 'Conectividade', value: 'Bluetooth 5.3 de baixa latência' },
      { label: 'Autonomia', value: 'Até 7h por carga + 21h no estojo' },
      { label: 'Proteção', value: 'Resistência IPX4 contra respingos e suor' },
      { label: 'Carregamento', value: 'USB-C rápido (10 min = 2h de uso)' },
      { label: 'Garantia', value: '90 dias direto na loja em Patrocínio' },
    ],
    badge: 'Oferta',
    featured: true,
  },
  {
    id: 'caixa-som-pulse',
    slug: 'caixa-de-som-portatil-pulse',
    name: 'Caixa de Som Portátil Pulse',
    price: 159.9,
    category: 'Acessórios',
    tags: ['acessorios', 'fones', 'novidade'],
    image: '/images/prod-caixa-som.jpg',
    gallery: ['/images/prod-caixa-som.jpg', '/images/banner-showcase.jpg'],
    unit: 'unidade',
    shortDescription:
      'Graves potentes de 15W RMS em formato compacto, alça reforçada e bateria para o dia inteiro.',
    description:
      'Ideal para churrascos, viagens ou mesa de trabalho. A Caixa Pulse combina tecido acústico resistente com radiador passivo que reforça os graves sem distorcer mesmo em volumes altos. Aceita pareamento estéreo com uma segunda unidade.',
    options: {
      label: 'Cor',
      values: ['Preto / Alça Laranja', 'Preto Total'],
    },
    specs: [
      { label: 'Potência', value: '15W RMS reais' },
      { label: 'Bateria', value: 'Até 12 horas contínuas' },
      { label: 'Recursos', value: 'Função TWS (pareia 2 caixas) + microfone' },
      { label: 'Entrada', value: 'Bluetooth 5.2, USB-C e Auxiliar P2' },
    ],
    badge: 'Novidade',
    featured: true,
  },
  {
    id: 'carregador-gan-65w',
    slug: 'kit-carregador-turbo-gan-65w',
    name: 'Kit Carregador Turbo GaN 65W',
    price: 119.9,
    originalPrice: 149.9,
    category: 'Acessórios',
    tags: ['acessorios', 'utilidades', 'carregadores', 'ofertas'],
    image: '/images/prod-carregador-gan.jpg',
    gallery: ['/images/prod-carregador-gan.jpg', '/images/prod-cabo-usbc.jpg'],
    unit: 'kit completo',
    shortDescription:
      'Tecnologia GaN compacta com duas portas USB-C Power Delivery e cabo trançado reforçado incluso.',
    description:
      'Carregue celular, tablet e até notebook compatível com máxima eficiência e menor aquecimento. A tecnologia Nitreto de Gálio (GaN) entrega potência real de 65W em um bloco pequeno que cabe no bolso.',
    options: {
      label: 'Cabo incluso',
      values: ['USB-C para USB-C', 'USB-C para Lightning'],
    },
    specs: [
      { label: 'Potência máxima', value: '65W Power Delivery + PPS' },
      { label: 'Saídas', value: '2 portas USB-C simultâneas' },
      { label: 'Cabo incluso', value: 'Trançado em nylon de 1,5 metro' },
      { label: 'Segurança', value: 'Proteção contra surto e superaquecimento' },
    ],
    badge: 'Oferta',
    featured: true,
  },
  {
    id: 'smartwatch-amoled-pro',
    slug: 'smartwatch-amoled-fit-pro',
    name: 'Smartwatch AMOLED Fit Pro',
    price: 249.9,
    category: 'Presentes',
    tags: ['presentes', 'acessorios', 'smartwatches', 'novidade'],
    image: '/images/prod-smartwatch.jpg',
    gallery: ['/images/prod-smartwatch.jpg', '/images/hero-presente.jpg'],
    unit: 'unidade',
    shortDescription:
      'Tela AMOLED de alto brilho, chamadas via Bluetooth, notificações e monitoramento esportivo.',
    description:
      'Um dos campeões de venda para presentear ou usar todos os dias. Com tela AMOLED nítida mesmo sob sol forte, atende ligações direto do pulso, lê notificações do WhatsApp e acompanha batimentos, passos e sono.',
    options: {
      label: 'Pulseira',
      values: ['Preto Esportivo', 'Grafite + Extra Laranja'],
    },
    specs: [
      { label: 'Display', value: 'AMOLED 1.43" Always-On' },
      { label: 'Compatibilidade', value: 'Android e iOS (iPhone)' },
      { label: 'Bateria', value: '5 a 7 dias de uso típico' },
      { label: 'Extras', value: 'Atende chamadas, +100 modos de treino' },
    ],
    badge: 'Mais vendido',
    featured: true,
  },
  {
    id: 'headphone-anc-studio',
    slug: 'headphone-anc-studio-wireless',
    name: 'Headphone ANC Studio Wireless',
    price: 219.9,
    originalPrice: 269.9,
    category: 'Acessórios',
    tags: ['acessorios', 'fones', 'ofertas', 'novidade'],
    image: '/images/prod-headphone-anc.jpg',
    gallery: ['/images/prod-headphone-anc.jpg', '/images/bento-novidade.jpg'],
    unit: 'unidade',
    shortDescription:
      'Almofadas macias com cancelamento ativo de ruído, áudio Hi-Fi e bateria para até 40 horas.',
    description:
      'Conforto absoluto para longas sessões de estudo, edição ou viagem. Possui arco ajustável, espumas memory foam e modo transparência para conversar sem tirar o fone da cabeça.',
    options: {
      label: 'Cor',
      values: ['Preto Matte', 'Chumbo'],
    },
    specs: [
      { label: 'Isolamento', value: 'Cancelamento Ativo de Ruído (ANC)' },
      { label: 'Autonomia', value: 'Até 40 horas com ANC desligado' },
      { label: 'Drivers', value: '40mm dinâmicos de alta definição' },
      { label: 'Conexão', value: 'Bluetooth 5.3 + cabo P2 incluso' },
    ],
    badge: 'Oferta',
    featured: true,
  },
  {
    id: 'luminaria-touch-led',
    slug: 'luminaria-touch-led-ambiente',
    name: 'Luminária Touch LED Ambiente',
    price: 89.9,
    category: 'Presentes',
    tags: ['presentes', 'utilidades', 'novidade'],
    image: '/images/prod-luminaria.jpg',
    gallery: ['/images/prod-luminaria.jpg', '/images/bento-presentes.jpg'],
    unit: 'unidade',
    shortDescription:
      'Iluminação quente regulável por toque, recarregável via USB-C — presente criativo para quarto ou mesa.',
    description:
      'Sem fios aparentes sobre a mesa: recarregue via USB-C e leve para qualquer canto da casa. Um toque alterna entre 3 intensidades suaves de luz âmbar aconchegante.',
    options: {
      label: 'Modelo',
      values: ['Geométrica Fosca', 'Minimalista Preta'],
    },
    specs: [
      { label: 'Intensidades', value: '3 níveis reguláveis por toque' },
      { label: 'Temperatura de cor', value: '3000K branco quente aconchegante' },
      { label: 'Alimentação', value: 'Bateria interna recarregável USB-C' },
      { label: 'Autonomia', value: 'Até 18h no modo suave' },
    ],
    featured: true,
  },
  {
    id: 'copo-termico-smart',
    slug: 'copo-termico-smart-inox-450ml',
    name: 'Copo Térmico Smart Inox 450ml',
    price: 79.9,
    originalPrice: 99.9,
    category: 'Presentes',
    tags: ['presentes', 'utilidades', 'ofertas'],
    image: '/images/prod-copo-termico.jpg',
    gallery: ['/images/prod-copo-termico.jpg', '/images/bento-presentes.jpg'],
    unit: 'unidade',
    shortDescription:
      'Aço inox parede dupla com acabamento fosco premium e indicador inteligente de temperatura.',
    description:
      'Mantém seu café quente durante toda a manhã ou sua bebida gelada por horas sem suar por fora. Acabamento fosco resistente a riscos, ideal para presente.',
    options: {
      label: 'Cor',
      values: ['Preto Matte', 'Aço Escovado'],
    },
    specs: [
      { label: 'Capacidade', value: '450 ml' },
      { label: 'Conservação', value: 'Quente até 12h • Gelado até 24h' },
      { label: 'Material', value: 'Aço Inox 304 livre de BPA' },
      { label: 'Vedação', value: 'Tampa com anel de silicone antivazamento' },
    ],
    badge: 'Oferta',
  },
  {
    id: 'powerbank-magsafe-10k',
    slug: 'power-bank-magnetico-10000mah',
    name: 'Power Bank Magnético 10.000mAh',
    price: 149.9,
    category: 'Utilidades',
    tags: ['utilidades', 'acessorios', 'carregadores', 'novidade'],
    image: '/images/prod-powerbank.jpg',
    gallery: ['/images/prod-powerbank.jpg', '/images/bento-novidade.jpg'],
    unit: 'unidade',
    shortDescription:
      'Carregamento sem fio magnético de encaixe firme + porta USB-C turbo de 20W para emergências.',
    description:
      'Encaixe magnético prático que dispensa cabos no bolso ou na mochila. Compatível com celulares com indução magnética (MagSafe) e também carrega qualquer aparelho via cabo USB-C turbo de 20W.',
    options: {
      label: 'Capacidade',
      values: ['10.000 mAh Slim', '10.000 mAh + Anel Magnético'],
    },
    specs: [
      { label: 'Capacidade real', value: '10.000 mAh' },
      { label: 'Carga sem fio', value: 'Indução magnética até 15W' },
      { label: 'Carga com cabo', value: 'USB-C Power Delivery 20W' },
      { label: 'Dimensões', value: 'Perfil fino e leve para bolso' },
    ],
    badge: 'Novidade',
    featured: true,
  },
  {
    id: 'cabo-usbc-trancado',
    slug: 'cabo-usbc-trancado-100w',
    name: 'Cabo USB-C Trançado Ultra 100W',
    price: 39.9,
    category: 'Acessórios',
    tags: ['acessorios', 'carregadores', 'ofertas'],
    image: '/images/prod-cabo-usbc.jpg',
    gallery: ['/images/prod-cabo-usbc.jpg', '/images/hero-acessorio.jpg'],
    unit: 'unidade',
    shortDescription:
      'Malha trançada em nylon anti-quebra com conectores metálicos e suporte a carga turbo até 100W.',
    description:
      'Desenvolvido para durar muito mais do que cabos comuns. Suporta dobras constantes, evita nós na mochila e transmite carga turbo e dados em alta velocidade.',
    options: {
      label: 'Comprimento',
      values: ['1,2 metro', '2,0 metros'],
    },
    specs: [
      { label: 'Potência suportada', value: 'Até 100W (5A) Power Delivery' },
      { label: 'Revestimento', value: 'Nylon trançado bicolor preto/laranja' },
      { label: 'Conectores', value: 'Alumínio reforçado anti-dobras' },
    ],
    badge: 'Oferta',
  },
  {
    id: 'garrafa-termica-inox',
    slug: 'garrafa-termica-graphite-700ml',
    name: 'Garrafa Térmica Graphite 700ml',
    price: 94.9,
    category: 'Utilidades',
    tags: ['utilidades', 'presentes'],
    image: '/images/prod-garrafa-termica.jpg',
    gallery: ['/images/prod-garrafa-termica.jpg', '/images/hero-presente.jpg'],
    unit: 'unidade',
    shortDescription:
      'Garrafa térmica minimalista de grande capacidade em aço escovado com tampa hermética.',
    description:
      'Perfeita para academia, escritório ou estrada. Corpo ergonômico fosco que encaixa no suporte do carro e mantém a temperatura interna estável o dia inteiro.',
    options: {
      label: 'Capacidade',
      values: ['700 ml Grafite'],
    },
    specs: [
      { label: 'Capacidade', value: '700 ml' },
      { label: 'Isolamento', value: 'Parede dupla selada a vácuo' },
      { label: 'Tampa', value: 'Rosca hermética em aço escovado' },
    ],
  },
  {
    id: 'luminaria-arco-led',
    slug: 'luminaria-arco-led-mesa',
    name: 'Luminária Arco LED Minimalista',
    price: 129.9,
    category: 'Presentes',
    tags: ['presentes', 'utilidades', 'novidade'],
    image: '/images/prod-luminaria-arco.jpg',
    gallery: ['/images/prod-luminaria-arco.jpg', '/images/hero-presente.jpg'],
    unit: 'unidade',
    shortDescription:
      'Design escultural em alumínio preto com faixa LED difusa de luz quente para setup ou criado-mudo.',
    description:
      'Transforma instantaneamente qualquer mesa de estudos, home office ou quarto. Luz indireta confortável aos olhos, sem cintilação.',
    options: {
      label: 'Temperatura de luz',
      values: ['Luz Quente 3000K', '3 Cores Ajustáveis'],
    },
    specs: [
      { label: 'Estrutura', value: 'Alumínio anodizado preto fosco' },
      { label: 'Alimentação', value: 'USB 5V com botão dimmer no cabo' },
      { label: 'Altura', value: '32 cm' },
    ],
    badge: 'Novidade',
  },
  {
    id: 'smartwatch-pulse-urban',
    slug: 'smartwatch-urban-series-amoled',
    name: 'Smartwatch Urban Series AMOLED',
    price: 289.9,
    originalPrice: 339.9,
    category: 'Presentes',
    tags: ['presentes', 'smartwatches', 'ofertas'],
    image: '/images/prod-smartwatch.jpg',
    gallery: ['/images/prod-smartwatch.jpg', '/images/banner-showcase.jpg'],
    unit: 'unidade',
    shortDescription:
      'Caixa metálica refinada, GPS integrado via app, NFC para acessos e carregamento por indução.',
    description:
      'Acabamento premium pensado para combinar com o trabalho e o treino. Tela de resposta rápida, monitoramento contínuo de saúde e resistência à água para uso diário sem preocupações.',
    options: {
      label: 'Caixa',
      values: ['45mm Preto Matte', '41mm Grafite'],
    },
    specs: [
      { label: 'Tela', value: 'AMOLED curva 60Hz de alto contraste' },
      { label: 'Carregamento', value: 'Base magnética por indução' },
      { label: 'Resistência', value: 'Certificação IP68' },
    ],
    badge: 'Oferta',
  },
];

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
