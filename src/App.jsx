import { useRef } from "react";
import clinic from "./data/client.js";
import PhotoCard from "./components/ui/PhotoCard.jsx";
import useClinicMotion from "./hooks/useClinicMotion.js";
import { getSafeExternalUrl } from "./utils/safeExternalUrl.js";

function Contact() {
  const contact = getSafeExternalUrl(clinic.contactUrl);
  const map = getSafeExternalUrl(clinic.mapUrl);
  return <footer id="contato"><div><small>Contato e localização</small>
    <h2>Vamos conversar?</h2><p>{clinic.email}</p>
    {contact && <a className="button" href={contact}>Agendar avaliação</a>}</div>
    <address><b>{clinic.location}</b><br />{clinic.hours}<br />
    {map && <a href={map}>Como chegar</a>}</address>
    <p className="disclosure">Clínica, equipe e endereço fictícios. Fotografias ilustrativas. Modelo criado por KalleDev.</p>
  </footer>;
}

export default function App() {
  const page = useRef(null);
  useClinicMotion(page);
  return <div ref={page}><header><a className="brand" href="#inicio"><img src="/favicon.svg" alt="" />{clinic.name}</a>
    <nav aria-label="Principal"><a href="#tratamentos">Tratamentos</a><a href="#resultados">Resultados</a><a href="#equipe">Equipe</a><a href="#contato">Contato</a></nav></header>
    <main id="inicio"><section className="hero"><div className="hero-copy"><small>{clinic.specialty}</small>
      <h1>{clinic.headline}</h1><p>{clinic.introduction}</p><a className="button" href="#tratamentos">Conheça os cuidados ↓</a></div>
      <div className="hero-photo"><img src={clinic.hero} alt="Sessão ilustrativa de cuidado facial" fetchPriority="high" /></div></section>
      <section id="tratamentos" className="wrap"><small>Tratamentos e produtos</small><h2>Os nossos cuidados</h2>
        <div className="catalog">{clinic.treatments.map(item => <PhotoCard key={item.name} photo={item.photo} title={item.name}>{item.text}</PhotoCard>)}</div></section>
      <section className="journey" id="resultados"><div><small>Resultados</small><h2>Como acompanhamos a evolução</h2><p>Exemplo ilustrativo de acompanhamento.</p></div>
        <div>{clinic.journey.map(([title, text], index) => <details key={title} open={index === 0}><summary>{title}</summary><p>{text}</p></details>)}</div></section>
      <section id="equipe" className="wrap"><small>Equipe</small><h2>Quem cuida de você</h2><div className="team">{clinic.team.map(person => <PhotoCard key={person.name} photo={person.photo} title={person.name}>{person.role}</PhotoCard>)}</div></section>
    </main><Contact /></div>;
}
