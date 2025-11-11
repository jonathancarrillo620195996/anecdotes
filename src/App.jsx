import { useState } from 'react'

const anecdotes = [
  "First, solve the problem. Then, write the code. - John Johnson",
  "Before software can be reusable it first has to be usable. - Ralph Johnson",
  "Premature optimization is the root of all evil. - Donald Knuth",
  "Talk is cheap. Show me the code. - Linus Torvalds",
  "It is not a bug - it is an undocumented feature.",
  "Programming is not about what you know; it is about what you can figure out."
];


function App() {
  const [index, setIndex] = useState(0);
  const [votes, setVotes] = useState(new Array(anecdotes.length).fill(0));

  const showRandomAnectode = () => {
    const random = Math.floor(Math.random() * anecdotes.length);
    setIndex(random);
  };

  const voteForAnecdote = () => {
    const copy = [...votes];
    copy[index] += 1;
    setVotes(copy);
  };

  const maxVotes = Math.max(...votes);
  const topIndex = votes.indexOf(maxVotes);

  return (
    <div>
      <h1>Anecdotas</h1>
      <p>{anecdotes[index]}</p>
      <p>Votos: {votes[index]}</p>
      <button onClick={voteForAnecdote}>Votar</button>
      <button onClick={showRandomAnectode}>Mostrar anécdota aleatoria</button>

      <h2>Mas votada</h2>
      <p>{anecdotes[topIndex]}</p>
      <p>Votos: {maxVotes}</p>
    </div>
  );
}

export default App
