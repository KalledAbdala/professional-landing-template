// Conteúdo deste objeto alimenta toda a landing page. Edite aqui ao criar
// uma versão para outro profissional; a estrutura e os componentes podem ficar iguais.
import profileImage from "../assets/logo.jpg";
import essenciaPhoto from "../assets/felix-ceremony-essencia.jpg";
import buffetPhoto from "../assets/felix-wedding-buffet.jpg";
import chacaraPhoto from "../assets/felix-ceremony-chacara.jpg";
import carouselSheila from "../assets/felix-carousel-sheila-casamento.jpg";
import carouselAnny from "../assets/felix-carousel-anny-aguiar.jpg";
import carouselFeatured from "../assets/felix-carousel-bride-groom-blue-suit.jpg";

const client = {
  name: "Felix Lamarca",
  brandMark: "F.",
  profession: "Celebrante de casamentos",
  headerCta: "Vamos conversar",
  navigation: [
    { label: "Sobre", href: "#sobre" },
    { label: "Cerimônias", href: "#cerimonias" },
    { label: "Momentos", href: "#momentos" },
  ],
  images: {
    profile: profileImage,
  },
  hero: {
    primaryCta: "Vamos criar esse momento",
    secondaryCta: "Conheça meu jeito",
    identityPhrase: "Cada história de amor merece ser celebrada com verdade, emoção e afeto.",
    autoplayIntervalMs: 5000,
    slides: [
      {
        src: carouselSheila,
        alt: "Felix posa com uma noiva e um noivo fardado durante cerimônia ao ar livre",
        label: "Casamento ao ar livre",
        objectPosition: "center 15%",
      },
      {
        src: carouselAnny,
        alt: "Felix posa entre os noivos Anny e Gui em um salão decorado para casamento",
        label: "Anny e Gui",
        objectPosition: "center 14%",
      },
      {
        src: carouselFeatured,
        alt: "Felix posa ao lado de uma noiva e de um noivo de terno azul em uma cerimônia ao ar livre",
        label: "Uma celebração com Felix",
        objectPosition: "center 17%",
      },
    ],
  },
  about: {
    kicker: "Um pouco sobre mim",
    title: "Mais que uma cerimônia,",
    highlight: " um encontro.",
    intro: "Eu acredito que cada história de amor tem um jeito próprio de ser celebrada.",
    description: "Meu papel é ouvir vocês com atenção, encontrar os detalhes que tornam essa história especial e transformar tudo em uma cerimônia leve, emocionante e verdadeira.",
    linkLabel: "Vamos conversar sobre vocês",
  },
  values: [
    { title: "A história de vocês", description: "Cada detalhe começa com uma boa conversa e muita escuta." },
    { title: "Palavras com sentido", description: "Um roteiro autoral, criado com cuidado e sem fórmulas prontas." },
    { title: "Presença de verdade", description: "Acolhimento e tranquilidade para viver cada instante." },
  ],
  services: {
    kicker: "Como posso fazer parte",
    title: "Uma celebração com",
    highlight: " a cara de vocês.",
    description: "Do primeiro papo ao grande dia, cada etapa é pensada para que vocês aproveitem o caminho também.",
    items: [
      { title: "Cerimônia personalizada", description: "Um roteiro escrito a partir da história, dos valores e do jeito de vocês." },
      { title: "Celebração com efeito civil", description: "Uma cerimônia especial que também pode oficializar a união, conforme a modalidade escolhida." },
      { title: "Renovação de votos", description: "Uma nova oportunidade de celebrar tudo o que vocês construíram juntos." },
    ],
    footnote: "Cada celebração é construída em conjunto. Vamos descobrir o formato ideal para vocês.",
  },
  gallery: {
    kicker: "Memórias que aquecem",
    title: "O começo de um",
    highlight: " para sempre.",
    description: "Alguns instantes de histórias celebradas com carinho.",
    photos: [
      {
        src: essenciaPhoto,
        alt: "Noiva e noivo trocam alianças durante a cerimônia, com Felix ao fundo",
        caption: "O sim na Essência Eventos",
      },
      {
        src: buffetPhoto,
        alt: "Felix entre o noivo de terno claro e a noiva em vestido branco",
        caption: "Um dia para guardar na memória",
      },
      {
        src: chacaraPhoto,
        alt: "Felix celebra uma cerimônia ao ar livre entre a noiva e o noivo fardado",
        caption: "Uma cerimônia ao ar livre",
      },
    ],
    // Reels públicos do perfil do Felix. Os vídeos são carregados pelo embed oficial do Instagram.
    videos: [
      { id: "DeWl4VLR1ez", title: "Vídeo de uma cerimônia conduzida por Felix", caption: "Um momento do grande dia" },
      { id: "DeXP8kyJPyt", title: "Vídeo de casamento escolhido por Felix", caption: "Histórias celebradas com afeto" },
      { id: "DboicCFtGiC", title: "Vídeo de casamento escolhido por Felix", caption: "Um dia para lembrar" },
    ],
  },
  testimonials: [
    {
      quote: "Equipe profissional. Gostamos muito do serviço prestado. Nós deram todo auxílio desde o início do contrato.",
      names: "Jéssica",
      context: "Avaliação 5/5 · agosto de 2024",
      sourceUrl: "https://www.casamentos.com.br/celebrante/felix-lamarca--e180039",
      rating: "5,0 / 5",
      sourceLabel: "Casamentos.com.br",
    },
    {
      quote: "Amanda e Willian agradecem ao Felix e à equipe pela realização do casamento e descrevem como maravilhoso o trabalho com fotos, filmagem, banda e cerimônia.",
      names: "Amanda & Willian",
      context: "Feedback publicado em dezembro de 2024",
      sourceUrl: "https://www.facebook.com/photo/?fbid=1135642161899797&set=pb.100063620706845.-2207520000",
      isSummary: true,
      sourceLabel: "Facebook",
    },
    {
      quote: "Gabriela agradece pelo suporte e conta que a equipe, a banda, o DJ e o cerimonial ajudaram a tornar o casamento bonito e organizado.",
      names: "Gabriela",
      context: "Feedback publicado em dezembro de 2024",
      sourceUrl: "https://www.facebook.com/photo/?fbid=1129662289164451&set=pb.100063620706845.-2207520000",
      isSummary: true,
      sourceLabel: "Facebook",
    },
    {
      quote: "Isabella e Matheus agradecem à equipe pela dedicação e pelo compromisso. A mensagem destaca a animação da banda e uma festa que os convidados queriam prolongar.",
      names: "Isabella & Matheus",
      context: "Feedback publicado em setembro de 2024",
      sourceUrl: "https://www.facebook.com/photo/?fbid=1068573428606671&set=pb.100063620706845.-2207520000",
      isSummary: true,
      sourceLabel: "Facebook",
    },
    {
      quote: "Joice e João agradecem ao DJ Bruno e à equipe por um casamento especial. O casal elogia a seleção musical e diz que recomendaria o trabalho.",
      names: "Joice & João",
      context: "Feedback publicado em setembro de 2024",
      sourceUrl: "https://www.facebook.com/photo/?fbid=1060767389387275&set=pb.100063620706845.-2207520000",
      isSummary: true,
      sourceLabel: "Facebook",
    },
  ],
  contact: {
    kicker: "O primeiro passo",
    title: "Vamos conversar sobre",
    highlight: " a história de vocês?",
    description: "Me contem um pouquinho sobre o que estão imaginando. Vai ser um prazer conhecer vocês.",
    cta: "Iniciar uma conversa",
    detail: "Sem compromisso. Só uma boa conversa para começar.",
    // Preencha com o contato real antes de publicar.
    whatsappUrl: "https://wa.me/5515981315444",
    email: "",
  },
  footer: {
    message: "Celebrar o amor, com verdade e afeto.",
    rights: "Todos os direitos reservados.",
    location: "Atendimento sob consulta",
    // Informe o endereço do Instagram do cliente quando confirmar o perfil correto.
    instagramUrl: "https://www.instagram.com/felixlamarcaeventos/",
  },
};

export default client;
