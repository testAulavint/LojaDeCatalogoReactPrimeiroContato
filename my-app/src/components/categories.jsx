import '../App.css'

function Categories({ text }) {
  return (
    <li className="categories-item">
      {text}
      <span className="spanIcon"></span>
    </li>
  );
}

export default Categories;
