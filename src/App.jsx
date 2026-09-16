import Navbar from "./components/Navbar";
import client from "./data/client";
import Hero from "./components/Hero";
import heroImage from "./assets/hero.jpg";
//import logo from "./assets/logo.jpg";

function App() {

  const links = [
    {
      id: 1,
      label: "Sobre",
      href: "#sobre"
    },
    {
      id: 2,
      label: "Serviços",
      href: "#serviços"
    },
    {
      id: 3,
      label: "Galeria",
      href: "#galeria"
    },
    {
      id: 4,
      label: "Contato",
      href: "#contato"
    },
  ];

  return (
    <>
      <Navbar 
        name={client.name}
        profession={client.profession}
        links={links}
        buttonText={client.buttonText}
      />

      <Hero
        name={client.name}
        profession={client.profession}
        headline={client.headline}
        description={client.description}
        heroButtonText={client.heroButtonText}
        heroImage={heroImage}
      />
    </>

  );
}


export default App;
