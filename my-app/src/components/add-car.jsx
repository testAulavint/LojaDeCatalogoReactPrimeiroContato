import "../App.css";

function CarItem({ name, price, onRemove }) {
  return (
    <li className="car-item">
      <input type="checkbox" className="check-item" />
      {"  "}
      {name} - R$ {price} <button onClick={onRemove}>Remover</button>
      <br />
    </li>
  );
}

function AddCar({ listCar = [], onRemove }) {
  return (
    <div className="add-car">
      <h5>Meu Carrinho</h5>
      <ul>
        {listCar.map((e, index) => (
          <CarItem key={index} name={e.name} price={e.price} onRemove={() => onRemove(index)} />
        ))}
      </ul>
    </div>
  );
}

export default AddCar;
