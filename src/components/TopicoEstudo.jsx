import { useState } from 'react';

export function TopicoEstudo({ titulo, descricao, codigoExemplo }) {
  const [mostrarDetalhes, setMostrarDetalhes] = useState(false);
  const [concluido, setConcluido] = useState(false);

  return (
    <article>
      <h2>{titulo}</h2>
      
      <button onClick={() => setMostrarDetalhes(!mostrarDetalhes)}>
        {mostrarDetalhes ? 'Ocultar conteúdo' : 'Ver conteúdo'}
      </button>

      <button onClick={() => setConcluido(!concluido)}>
        {concluido ? 'Concluído' : 'Marcar como estudado'}
      </button>

      {mostrarDetalhes && (
        <div>
          <p>{descricao}</p>
          {codigoExemplo && (
            <pre>
              <code>{codigoExemplo}</code>
            </pre>
          )}
        </div>
      )}
    </article>
  );
}
