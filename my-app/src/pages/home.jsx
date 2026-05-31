import "../App.css";
import Header from "../components/header";
import Categories from "../components/categories";

function Home() {
  // Lista de itens para renderizar o menu
  const listMenu = [
    { id: 1, text: "Home" },
    { id: 2, text: "Itens" },
    { id: 3, text: "Contacts" },
    { id: 4, text: "About" },
  ];
  // Lista de categorias
  const listCategories = [
    { id: 1, text: "Eletronics" },
    { id: 2, text: "Accessories" },
    { id: 3, text: "Books" },
    { id: 4, text: "Condiments" },
    { id: 5, text: "VideoGames" },
    { id: 6, text: "Toys" },
  ];
  // Renderização do componente Home, incluindo o menu e as categorias
  return (
    <>
      <div className="home">
        <header className="cabecalho">
          <ul className="menu">
            {listMenu.map((e) => (
              <Header key={e.id} text={e.text} />
            ))}
          </ul>
        </header>

        <div className="container-cat">
          <ul className="categories">
            {listCategories.map((e) => (
              <Categories key={e.id} text={e.text} />
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

export default Home;
