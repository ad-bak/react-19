import ReactDOM from "react-dom/client";
import { updateNameInDB } from "./api";
import { useActionState } from "react";

export default function App() {
  const [state, actionFunction, isPending] = useActionState(formAction, { name: JSON.parse(localStorage.getItem("name")) || "Anonymous user" });

  async function formAction(prevState, formData) {
    try {
      const newName = await updateNameInDB(formData.get("name"));
      return { name: newName };
    } catch (error) {
      console.error(error.message);
      return prevState;
    }
  }

  return (
    <>
      <p className="username">
        Current user: <span>{state.name}</span>
      </p>
      <form action={actionFunction} disabled={isPending}>
        {isPending && <p>Updating...</p>}
        <input type="name" required name="name" />
        <button type="submit">Update</button>
      </form>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
