import { useState } from 'react';

export function DuvidasForm() {
  const [textoDuvida, setTextoDuvida] = useState('');
  const [listaDuvidas, setListaDuvidas] = useState([]);

  function adicionarDuvida(evento) {
    evento.preventDefault();
    if (textoDuvida.trim() === '') return;

    setListaDuvidas([...listaDuvidas, textoDuvida]);
    setTextoDuvida('');
  }

  return (
    <section>
      <h2>Registro de Dúvidas</h2>
      
      <form onSubmit={adicionarDuvida}>
        <input
          type="text"
          placeholder="Digite sua dúvida sobre React..."
          value={textoDuvida}
          onChange={(e) => setTextoDuvida(e.target.value)}
        />
        <button type="submit">Registrar Dúvida</button>
      </form>

      <ul>
        {listaDuvidas.map((duvida, index) => (
          <li key={index}>{duvida}</li>
        ))}
      </ul>
    </section>
  );
}
