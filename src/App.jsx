import { Suspense } from "react";
import { use } from "react";
import ReactDOM from "react-dom/client";

const fetchPromise = fetch("https://jsonplaceholder.typicode.com/todos/1").then((res) => res.json());

function PokemonData() {
  const pokemon = use(fetchPromise);
  return (
    <div>
      <h1>{pokemon.title}</h1>
      <p>{pokemon.completed.toString()}</p>

      <p>{pokemon.id}</p>
    </div>
  );
}

export default function App() {
  return (
    <>
      <pre style={{ whiteSpace: "pre-wrap", wordWrap: "break-word" }}>
        <Suspense fallback={<h1>Loading...</h1>}>
          <PokemonData />
        </Suspense>
        <p>dsdsd</p>
      </pre>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
