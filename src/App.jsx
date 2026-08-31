import Navbar from "./components/Navbar";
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
        name="Felix Lamarca"
        links={links}
        buttonText="Entre em contato"
      />
    </>

    

  );
}


export default App;
