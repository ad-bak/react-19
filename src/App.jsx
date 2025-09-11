import ReactDOM from "react-dom/client";
import { updateNameInDB } from "./api";
import { useActionState } from "react";
import { useOptimistic } from "react";
import { useFormStatus } from "react-dom";

export default function App() {
  const [state, actionFunction, isPending] = useActionState(formAction, {
    error: null,
    name: JSON.parse(localStorage.getItem("name")) || "Anonymous user",
  });

  const [optimisticName, setOptimisticName] = useOptimistic(state.name);

  async function formAction(prevState, formData) {
    setOptimisticName(formData.get("name"));
    state.error = null;
    try {
      const newName = await updateNameInDB(formData.get("name"));
      return { name: newName };
    } catch (error) {
      console.error(error);
      return { error, name: prevState.name };
    }
  }

  return (
    <>
      <p className="username">
        Current user: <span>{optimisticName}</span>
      </p>
      <form action={actionFunction} disabled={isPending}>
        <input type="name" required name="name" />
        <MyButton type="submit">Update</MyButton>
        {state.error && <p className="error">{state.error.message}</p>}
      </form>
    </>
  );
}

function MyButton({ children, ...rest }) {
  const { pending } = useFormStatus();
  return (
    <button {...rest} disabled={pending}>
      {pending ? "Submitting" : children}
    </button>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
