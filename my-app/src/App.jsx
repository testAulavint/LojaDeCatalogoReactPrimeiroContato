import "./App.css";
import Home from "./pages/home";
import ProductCard from "./components/productcard";
import AddCar from "./components/add-car";
import { useState } from "react";

function App() {
  const [listCar, setListCar] = useState([]);

  const addItem = (name, price) => {
    setListCar([...listCar, { name, price }]);
  };

  const productsFet = [
    {
      image:
        "https://dverr7iyvl0k.cloudfront.net/Custom/Content/Products/14/90/14905_video-game-playstation-5-digital-825gb-bundle-2-bc-223090_z2_638972448256898529.webp",
      name: "Playstation 5 sem Drive de disco",
      price: "3.599,00",
      discount: "5% OFF no PIX",
    },
    {
      image:
        "https://a-static.mlcdn.com.br/800x800/tv-tl067m-4k-50-polegadas-smart-multilaser/lojaszema/5794/e028046da9a7f898dac54dd3703b6660.jpeg",
      name: "Smart TV 4K 50'' Multilaser",
      price: "2.399,00",
      discount: "5% OFF no PIX",
    },
    {
      image:
        "https://lojaibyte.vteximg.com.br/arquivos/ids/414469/smart-tv-hq-50-led-ultra-hd-4k-UDE50HR315LN-LP03-min.jpg?v=638229546515030000",
      name: "Smart TV 4K 50'' Multilaser",
      price: "2.399,00",
      discount: "3% OFF no PIX",
    },
    {
      image:
        "https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/gldn-Xbox-Cntrl-White-b01?qlt=90&wid=1253&hei=705&extendN=0.12,0.12,0.12,0.12&bgc=FFFFFFFF&fmt=jpg",
      name: "Controle Xbox Wireless",
      price: "499,00",
      discount: "5% OFF no PIX",
    },
  ];

  return (
    <>
      <Home />
      <AddCar listCar={listCar} />
      <div className="products">
        <h2>Featured Products</h2>
        <br />
        {/* Renderização dos PRODUTOS EM DESTAQUE usando o componente ProductCard */}
        <div className="products-featured">
          <div className="products-itens">
            {productsFet.map((e) => (
              <ProductCard
                image={e.image}
                name={e.name}
                price={e.price}
                discount={e.discount}
                onAdd={addItem}
              />
            ))}

            <br />
          </div>
          {/* Renderização da seção "Explore More" com produtos adicionais usando o componente ProductCard */}
          <h3>Explore More</h3>
          <br />
          <div className="explore-more">
            <ProductCard
              image="https://static.mundomax.com.br/produtos/67546/550/1.webp"
              name="Gabinete Gamer Redragon Dark Avenger Preto e Vermelho"
              price={"399,90"}
              discount="5% OFF no PIX"
              onAdd={addItem}
            />
            <ProductCard
              image="https://images.tcdn.com.br/img/img_prod/374123/teclado_magnetico_gamer_fidd_usb_rgb_60_switch_pink_magnetico_abnt2_black_white_k683bw_rgb_pt_redrag_42921_1_e9099aaf4699d1528875a6faad793368.jpg"
              name="Teclado Mágico Gamer Fidd USB RGB"
              price={"269,90"}
              discount="5% OFF no PIX"
              onAdd={addItem}
            />
            <ProductCard
              image="https://images.tcdn.com.br/img/img_prod/1298816/xbox_series_s_1tb_preto_233_1_b1762d9fe1a725a1d6490b34be52ad34.png"
              name="Xbox Series S 1TB Preto"
              price={"2.399,00"}
              discount="5% OFF no PIX"
              onAdd={addItem}
            />
            <ProductCard
              image="https://http2.mlstatic.com/D_Q_NP_2X_697824-CBT110457626435_042026-T.webp"
              name="Ball World Cup FIFA 2010 Adidas Jabulani"
              price={"3.859,00"}
              discount="5% OFF no PIX"
              onAdd={addItem}
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
