import facial from "../assets/facial.jpg";
import ritual from "../assets/ritual.jpg";
import cosmetics from "../assets/cosmeticos.jpg";
import lia from "../assets/lia.jpg";
import ana from "../assets/ana.jpg";

export default {
  name: "Ília", specialty: "Estética integrativa",
  headline: "Tempo para a sua pele.", hero: facial,
  introduction: "Um espaço de escuta e cuidado, onde cada protocolo começa com uma conversa sobre você.",
  treatments: [
    { name: "Cuidado facial", photo: facial, text: "Limpeza e hidratação pensadas para a textura e a sensibilidade da sua pele." },
    { name: "Rituais corporais", photo: ritual, text: "Sessões de cuidado corporal que reservam uma pausa na rotina." },
    { name: "Rotina em casa", photo: cosmetics, text: "Orientação sobre cosméticos e hábitos que fazem sentido para o seu dia." },
  ],
  team: [
    { name: "Lia Prado", role: "Estética facial", photo: lia },
    { name: "Ana Melo", role: "Cuidados corporais", photo: ana },
  ],
  journey: [
    ["Primeira avaliação", "Conversamos sobre sua rotina, suas expectativas e o que você gostaria de acompanhar."],
    ["Registro da evolução", "Usamos registros autorizados, feitos com iluminação semelhante, para comparar etapas do cuidado."],
    ["Reavaliação", "Revisamos os registros com você e ajustamos o plano conforme a resposta individual."],
  ],
  location: "Jardim Botânico · Sorocaba, SP", hours: "Segunda a sexta, das 9h às 18h",
  email: "oi@ilia.example", contactUrl: "", mapUrl: "",
};
