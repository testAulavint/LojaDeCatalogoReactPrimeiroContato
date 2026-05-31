import "../App.css";

function Formulario() {
  const handleSubmit = (event) => {
    event.preventDefault();
  };
  return (
    <>
      <div>
        <h3 className="formTitle">Talk to us.</h3>
        <form className="formulario" onSubmit={handleSubmit}>
          <label htmlFor="nome">Name:</label>
          <input type="text" id="nome" name="nome" required />

          <label htmlFor="email">Email:</label>
          <input type="email" id="email" name="email" required />

          <label htmlFor="mensagem">Message:</label>
          <textarea id="mensagem" name="mensagem" rows="4" required></textarea>

          <button type="submit">Register</button>
        </form>
      </div>
    </>
  );
}

export default Formulario;
