export const siteConfig = {
  brand: 'Alves Construção Civil',
  brandVisual: {
    symbol: '/images/alves-simbolo.png',
    wordmark: 'ALVES',
    descriptor: 'CONSTRUÇÃO CIVIL',
  },
  // Opcional: imagem autorizada para substituir a cena vetorial da abertura.
  heroVisual: { image: '', imageAlt: '', caption: 'CONCEITO ARQUITETÔNICO' },
  slogan: 'Do primeiro traço à obra pronta.',
  whatsappNumber: '5519971303362',
  whatsappDisplay: '(19) 97130-3362',
  whatsappMessage: 'Olá! Conheci a Alves Construção Civil pelo site e gostaria de conversar sobre um projeto. Podemos agenda um orçamento?',
  // Atualize as descrições e confirme as áreas oferecidas com a empresa antes de publicar.
  services: [
    { id: 'construcao-residencial', name: 'Construção residencial', description: 'Construção de residências, com etapas e escopo alinhados ao projeto.' },
    { id: 'reformas', name: 'Reformas', description: 'Renovação e melhoria de ambientes residenciais conforme as necessidades do espaço.' },
    { id: 'ampliacoes', name: 'Ampliações', description: 'Criação ou adaptação de espaços para ampliar a área de um imóvel.' },
    { id: 'comerciais', name: 'Espaços comerciais', description: 'Construção ou reforma de ambientes voltados a atividades comerciais.' },
  ] as Service[],
  works: [
    { id: 'obras-1', name: 'Preparação da laje', category: 'Lajes', images: [{ src: '/images/Obras1.jpg', alt: 'Armação e eletrodutos instalados sobre uma laje em construção' }] },
    { id: 'obras-2', name: 'Estrutura e alvenaria', category: 'Estrutura', images: [{ src: '/images/Obras2.jpg', alt: 'Execução de vigas com formas de madeira junto às paredes de alvenaria' }] },
    { id: 'obras-3', name: 'Armação da laje', category: 'Lajes', images: [{ src: '/images/Obras3.jpeg', alt: 'Vista da armação da laje, com eletrodutos e armaduras dos pilares' }] },
    { id: 'obras-4', name: 'Concretagem da estrutura', category: 'Estrutura', images: [{ src: '/images/Obras4.jpeg', alt: 'Vista externa da construção com caminhão betoneira e bomba de concreto' }] },
    { id: 'obras-6', name: 'Revestimento da escada', category: 'Acabamentos', images: [{ src: '/images/Obras6.jpeg', alt: 'Escada com degraus revestidos em material escuro com veios claros' }] },
    { id: 'obras-7', name: 'Bancada e revestimentos', category: 'Acabamentos', images: [{ src: '/images/Obras7.jpeg', alt: 'Banheiro em acabamento com bancada branca e revestimentos claros nas paredes e no piso' }] },
    { id: 'obras-8', name: 'Acabamentos internos', category: 'Acabamentos', images: [{ src: '/images/Obras8.jpeg', alt: 'Ambiente interno com escada e piso claro durante a etapa de acabamento' }] },
    { id: 'acabamento-1', name: 'Bancada e churrasqueira', category: 'Acabamentos', images: [{ src: '/images/Acabamento.jpeg', alt: 'Bancada de cozinha com cuba, armários de madeira e churrasqueira embutida em parede revestida' }] },
    { id: 'acabamento-2', name: 'Bancada e armários', category: 'Acabamentos', images: [{ src: '/images/Acabamento2.jpeg', alt: 'Bancada com cuba e armários de madeira diante de parede revestida com placas claras' }] },
    { id: 'acabamento-3', name: 'Cozinha e ilha', category: 'Acabamentos', images: [{ src: '/images/Acabamento3.jpeg', alt: 'Cozinha com ilha e armários de madeira sob teto com estrutura aparente' }] },
    { id: 'acabamento-4', name: 'Churrasqueira embutida', category: 'Acabamentos', images: [{ src: '/images/Acabamento4.jpeg', alt: 'Churrasqueira metálica embutida em parede revestida com placas claras' }] },
    { id: 'acabamento-5', name: 'Bancada com cuba', category: 'Acabamentos', images: [{ src: '/images/Acabamento5.jpeg', alt: 'Bancada clara com cuba redonda e armários de madeira' }] },
  ] as Project[],
  projects: [
    { id: 'casa', name: 'Fachada contemporânea', category: 'Fachadas', images: [{ src: '/images/Casa.png', previewSrc: '/images/previews/casa.jpg', alt: 'Fachada residencial com cobertura plana, detalhe em tijolos e garagem' }] },
    { id: 'casa-2', name: 'Fachada com varanda', category: 'Fachadas', images: [{ src: '/images/Casa2.png', previewSrc: '/images/previews/casa2.jpg', alt: 'Fachada residencial com telhado cerâmico, varanda e garagem lateral' }] },
    { id: 'planta', name: 'Planta residencial', category: 'Plantas', imageFit: 'contain', images: [{ src: '/images/Planta.png', previewSrc: '/images/previews/planta.jpg', alt: 'Planta residencial com dois quartos, banheiro, sala, cozinha, lavanderia e varanda' }] },
    { id: 'revestimento-vertical', name: 'Revestimento vertical', category: 'Revestimentos', images: [{ src: '/images/Projeto.jpeg', alt: 'Painel vertical em revestimento durante a instalação em um ambiente com pé-direito alto' }] },
    { id: 'piscina-area-externa', name: 'Piscina e área externa', category: 'Áreas externas', images: [{ src: '/images/Projeto2.jpeg', alt: 'Piscina revestida junto a uma área coberta, durante a etapa de acabamento' }] },
  ] as Project[],
  // O comparador só aparece quando as duas imagens reais forem cadastradas.
  beforeAfter: null as BeforeAfter | null,
  business: {
    email: 'alvesconstrucaocivil2@gmail.com',
    address: '',
    hours: '',
    serviceArea: '',
    instagram: 'https://www.instagram.com/contrutor_?utm_source=ig_web_button_share_sheet&cnvx=ZDNlZDc0MzIxNw==',
    facebook: '',
  },
}

export type Service = {
  id: string
  name: string
  description: string
  image?: string
  imageAlt?: string
}

export type Project = {
  id: string
  name: string
  category: string
  description?: string
  solution?: string
  imageFit?: 'cover' | 'contain'
  images: { src: string; previewSrc?: string; alt: string }[]
}

export type BeforeAfter = {
  title: string
  before: { src: string; alt: string }
  after: { src: string; alt: string }
}
