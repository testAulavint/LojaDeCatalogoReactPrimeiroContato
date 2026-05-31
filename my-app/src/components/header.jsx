import "../App.css";

function Header({ text }) {
  return (
    <>
      <li className="menu-item">{text}</li>
    </>
  );
}

export default Header;
