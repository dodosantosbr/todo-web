import { useEffect, useState } from "react";

type Todo = {
  id: number;
  title: string;
  done: boolean;
};

type Filter = "all" | "active" | "completed";

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  async function loadTodos() {
    const res = await fetch("http://localhost:3333/todos");
    const data = await res.json();
    setTodos(data);
  }

  useEffect(() => {
    loadTodos();
  }, []);

  async function createTodo() {
    if (!title) return;

    await fetch("http://localhost:3333/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });

    setTitle("");
    loadTodos();
  }

  async function deleteTodo(id: number) {
    await fetch(`http://localhost:3333/todos/${id}`, {
      method: "DELETE",
    });

    loadTodos();
  }

  async function toggleTodo(todo: Todo) {
    await fetch(`http://localhost:3333/todos/${todo.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ done: !todo.done }),
    });

    loadTodos();
  }

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.done;
    if (filter === "completed") return todo.done;
    return true;
  });

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center">
      <div className="w-full h-64 bg-gradient-to-r from-purple-600 to-indigo-700 flex items-center justify-center">
        <h1 className="text-white text-5xl tracking-[10px] font-bold">TODO</h1>
      </div>

      <div className="w-[420px] -mt-24">
        {/* INPUT */}
        <div className="bg-slate-800 rounded-lg p-4 mb-6 shadow-lg flex gap-2">
          <input
            className="flex-1 bg-transparent text-white outline-none"
            placeholder="Create a new todo..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && createTodo()}
          />

          <button
            onClick={createTodo}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-1 rounded"
          >
            Add
          </button>
        </div>

        {/* LIST */}
        <div className="bg-slate-800 rounded-lg shadow-lg overflow-hidden">
          {filteredTodos.map((todo) => (
            <div
              key={todo.id}
              className="flex items-center justify-between px-4 py-3 border-b border-slate-700"
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={todo.done}
                  onChange={() => toggleTodo(todo)}
                />

                <span
                  className={
                    todo.done ? "line-through text-gray-500" : "text-white"
                  }
                >
                  {todo.title}
                </span>
              </div>

              <button
                onClick={() => deleteTodo(todo.id)}
                className="text-red-400 hover:text-red-600"
              >
                ✕
              </button>
            </div>
          ))}

          <div className="flex justify-between items-center text-gray-400 text-sm px-4 py-3">
            <span>{todos.filter((t) => !t.done).length} items left</span>
          </div>
        </div>

        {/* FILTERS */}
        <div className="bg-slate-800 mt-4 rounded-lg flex justify-center gap-6 p-3 text-gray-400">
          <button
            onClick={() => setFilter("all")}
            className={filter === "all" ? "text-blue-400" : ""}
          >
            All
          </button>

          <button
            onClick={() => setFilter("active")}
            className={filter === "active" ? "text-blue-400" : ""}
          >
            Active
          </button>

          <button
            onClick={() => setFilter("completed")}
            className={filter === "completed" ? "text-blue-400" : ""}
          >
            Completed
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
