import "../App.css";

function ProductCard({ image, name, price, discount, onAdd }) {
  return (
    <>
      <div className="card">
        <div className="image-container">
          <img src={image} alt="Produto" className="product-image" />
        </div>
        <div className="card-content">
          <div className="product-info">
            <p>{name}</p>
            <br />
            <p>
              ${price}
              <span className="discount">{discount}</span>
            </p>{" "}
          </div>
          <button className="add-to-cart" onClick={() => onAdd?.(name, price)}>
            Adicionar ao Carrinho
          </button>
        </div>
      </div>
    </>
  );
}
export default ProductCard;
