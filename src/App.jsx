import client from "./data/client.js";

export default function App() {
  return <>
    <header><b>{client.logo}</b><a href="#contato">Contato</a></header>
    <main><h1>{client.name}</h1><p>{client.intro}</p>
      <section><h2>Serviços</h2><ul>{client.services.map(item => <li key={item}>{item}</li>)}</ul></section>
      <section><h2>Sobre a empresa</h2><p>{client.about}</p></section>
      <section id="contato"><h2>Contato</h2><p>{client.contact}</p></section>
    </main></>;
}
