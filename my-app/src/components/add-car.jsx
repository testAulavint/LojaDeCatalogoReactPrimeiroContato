import "../App.css";

function CarItem({ name, price }) {
  return (
    <li className="car-item">
      <input type="checkbox" className="check-item" />
      {"  "}
      {name} - R$ {price}
      <br />
    </li>
  );
}

function AddCar({ listCar = [] }) {
  return (
    <div className="add-car">
      <h5>Meu Carrinho</h5>
      <ul>
        {listCar.map((e, index) => (
          <CarItem key={index} name={e.name} price={e.price} />
        ))}
      </ul>
    </div>
  );
}

export default AddCar;
