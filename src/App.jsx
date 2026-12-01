import { Header } from './components/Header';
import { TopicoEstudo } from './components/TopicoEstudo';
import { DuvidasForm } from './components/DuvidasForm';
import './App.css'

export function App() {
  const conteudos = [
    {
      id: 1,
      titulo: 'Git e GitHub',
      descricao: ' Você cria uma branch no seu Git local, registra pontos de salvamento com commits e envia tudo para o repositório remoto na nuvem usando o push.',
      codigoExemplo: 'git init && git checkout -b feat-login && git add . && git commit -m "Login" && git push -u origin feat-login'
    },
    {
      id: 2,
      titulo: 'Node.js e npm',
      descricao: ' O Node.js fornece o ambiente de execução para rodar JavaScript fora do navegador, enquanto o npm gerencia a instalação de pacotes prontos e trava suas versões para evitar conflitos.',
      codigoExemplo: 'node -v && npm init -y && npm install react@19.0.0 && node index.js'
    },
    {
      id: 3,
      titulo: 'React e JSX',
      descricao: 'O React é uma biblioteca focada em construir interfaces reativas divididas em peças, e o JSX é a sintaxe que permite escrever código parecido com HTML diretamente dentro do JavaScript.',
      codigoExemplo: 'function App() { const titulo = "Meu App React"; return <h1 className="destaque">{titulo}</h1> ; }'
    },
    {
      id: 4,
      titulo: 'Componentes e props',
      descricao: ' Componentes são funções com inicial maiúscula que retornam blocos visuais em JSX e recebem props (dados externos) para serem personalizados e reutilizados.',
      codigoExemplo: 'function Saudacao({ nome }) { return <p>Olá, {nome}!</p>; }export default function App() {  return <Saudacao nome="Ana" /> ; } '
    },
    {
      id: 5,
      titulo: 'Estado e Hooks',
      descricao:' O useState cria uma memória interna que atualiza a tela automaticamente de forma declarativa (usando atualizações funcionais) e deve ser chamado apenas no topo dos componentes React.',
      codigoExemplo: 'import { useState } from "react"; export default function Contador() { const [n, setN] = useState(0); return <button onClick={() => setN((prev) => prev + 1)}>{n}</button>;} '
    },
    {
      id: 6,
      titulo: 'Eventos e validação',
      descricao:' Ações do usuário como onClick recebem a referência de uma função para serem disparadas no momento certo, usando métodos como .trim() para validar e barrar textos vazios ou só com espaços.',
      codigoExemplo: 'import { useState } from "react"; export default function Form() {  const [texto, setTexto] = useState("");  const enviar = () => texto.trim() && alert(texto.trim());  return (  <>  <input value={texto} onChange={(e) => setTexto(e.target.value)} />  <button onClick={enviar}>Enviar</button>  </> ); } '
    },
    {
      id: 7,
      titulo: 'Listas e imutabilidade',
      descricao:'• Listas são exibidas na tela com map() usando keys únicas e estáveis, e qualquer modificação deve criar uma cópia nova do array sem alterar o original.',
      codigoExemplo: 'import { useState } from "react"; export default function Lista() { const [itens, setItens] = useState([{ id: 1, nome: "Item A" }]); const adicionar = () => setItens((prev) => [...prev, { id: Date.now(), nome: "Novo" }]); return (  <> <button onClick={adicionar}>+</button>  <ul>{itens.map((i) => <li key={i.id}>{i.nome}</li>)}</ul>  </> );}'
    },
    {
      id: 8,
      titulo: 'Arquitetura web',
      descricao:'O frontend (tela) se comunica com o backend (servidor) via APIs ou guarda dados no navegador com localStorage, rodando como uma SPA de página única ou evoluindo para um PWA instalável e offline.',
      codigoExemplo: 'async function sincronizar() { localStorage.setItem("status", "ativo"); const res = await fetch("https://exemplo.com"); return res.json();}'
    }
  ];

  return (
    <div>
      <Header 
        titulo="Guia de Estudos - React em Prática" 
        subtitulo="Programação de Aplicativos - SENAI" 
      />

      <main>
        {conteudos.map((item) => (
          <TopicoEstudo
            key={item.id}
            titulo={item.titulo}
            descricao={item.descricao}
            codigoExemplo={item.codigoExemplo}
          />
        ))}
      </main>

      <DuvidasForm />
    </div>
  );
}

export default App;
