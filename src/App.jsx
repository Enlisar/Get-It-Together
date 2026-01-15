import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const today = new Date();
  const month = today.getMonth() + 1;
  const year = today.getFullYear();
  const date = today.getDate();
  const currentDate = date + "/" + month + "/" + year;

  const [newTodo, setNewTodo] = useState("");

  const [title, setTitle] = useState(() => {
    const savedTitle = localStorage.getItem("title");
    return savedTitle ? JSON.parse(savedTitle) : "New Page";
  });

  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved
      ? JSON.parse(saved)
      : [{ id: 1, text: "Press × to remove a task", completed: false }];
  });

  const [dispTodo, setDispTodo] = useState(todos);
  const [filt, setFilt] = useState("All");

  useEffect(() => {
    if (filt == "All") {
      setDispTodo(todos);
    } else if (filt == "Completed") {
      setDispTodo(todos.filter((todo) => todo.completed == true));
    } else if (filt == "Pending") {
      setDispTodo(todos.filter((todo) => todo.completed == false));
    }
  }, [todos, filt]);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    localStorage.setItem("title", JSON.stringify(title));
  }, [title]);

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const addTodo = (e) => {
    e.preventDefault();
    if (newTodo.trim()) {
      setTodos([
        ...todos,
        {
          id: Date.now(),
          text: newTodo.trim(),
          completed: false,
        },
      ]);
      setNewTodo("");
    }
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const changingFilt = (e) => {
    setFilt(e.target.value);
  };

  return (
    <>
      <div>
        <div className="flex min-h-15">
          <div className="h-[7vw] w-[10vw] min-h-15 min-w-15 text-[#5A3E2D] font-serif sm:text-[1.5vw] text-[11px] font-bold flex justify-center items-end border-b-4 border-b-[#D2936D]">
            <p className="select-none">{currentDate}</p>
          </div>
          <div className="h-[7vw] min-h-15 text-center w-full text-[#5A3E2D] font-serif sm:text-[3vw] text-xl font-bold flex justify-center items-end border-b-4 border-b-[#D2936D] border-l-4 border-l-[#D2936D]">
            <div>
              <input
                type="text"
                className="flex-1 bg-transparent border-0 outline-none placeholder:opacity-60 text-center"
                placeholder="Enter Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
          </div>
        </div>
        <div>
          <ul className="list-none">
            {dispTodo.map((todo) => (
              <li
                key={dispTodo.id}
                className="flex items-center relative min-h-12 group border-b border-b-[#D2936D]"
              >
                <div
                  className={`text-3xl text-[#5A3E2D] border-r-4 border-r-[#D2936D] cursor-pointer w-[9.34vw] min-w-16 pr-3 text-right ${
                    todo.completed ? "opacity-50" : ""
                  }`}
                >
                  •
                </div>
                <div
                  className={`select-none flex-1 sm:text-2xl text-xl font-serif text-[#5A3E2D] pl-4 cursor-pointer ${
                    todo.completed ? "line-through opacity-60" : ""
                  }`}
                  onClick={() => toggleTodo(todo.id)}
                >
                  {todo.text}
                </div>
                <button
                  className="bg-transparent text-[#5A3E2D] border-0 text-notebook-dark text-2xl cursor-pointer px-2 sm:opacity-0 opacity-50 group-hover:opacity-50 transition-opacity duration-200 leading-10 w-10 h-10 flex items-center justify-center hover:opacity-100 hover:text-black"
                  onClick={() => deleteTodo(todo.id)}
                  aria-label="Delete todo"
                >
                  ×
                </button>
              </li>
            ))}
            <li className="flex items-center relative min-h-12 group border-b border-b-[#D2936D] mb-13 bg-[#d9bc8f]">
              <div
                className={`text-3xl text-[#5A3E2D] border-r-4 border-r-[#D2936D] cursor-pointer w-[9.34vw] min-w-16 pr-3 text-right opacity-60`}
              >
                •
              </div>
              <div
                className={`select-none flex-1 text-2xl text-[#5A3E2D] pl-4 cursor-text opacity-60`}
              >
                <form
                  className="flex items-center h-full w-full"
                  onSubmit={addTodo}
                >
                  <input
                    type="text"
                    className="flex-1 bg-transparent border-0 border-b border-dashed text-xl text-notebook-dark outline-none placeholder:opacity-60 focus:border-solid"
                    placeholder="Add new todo..."
                    value={newTodo}
                    onChange={(e) => setNewTodo(e.target.value)}
                  />
                </form>
              </div>
            </li>
          </ul>
        </div>
        <div className="w-full h-12 bg-[#4f3423] fixed left-0 bottom-0 flex justify-around items-center text-amber-100">
          <div className="inline-flex items-center">
            <label
              className="relative flex items-center cursor-pointer"
              htmlFor="all-filter"
            >
              <input
                name="filter"
                type="radio"
                className="peer h-5 w-5 cursor-pointer appearance-none rounded-full border border-slate-300 checked:border-slate-800 transition-all"
                id="all-filter"
                value="All"
                onChange={changingFilt}
                defaultChecked={true}
              />
              <span className="absolute w-3 h-3 rounded-full opacity-0 peer-checked:opacity-100 transition-opacity duration-200 top-2 left-2 transform -translate-x-1/2 -translate-y-1/2">
                <svg
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  className="w-4 h-4"
                >
                  <path d="M2 6.342a3.375 3.375 0 0 1 6-2.088 3.375 3.375 0 0 1 5.997 2.26c-.063 2.134-1.618 3.76-2.955 4.784a14.437 14.437 0 0 1-2.676 1.61c-.02.01-.038.017-.05.022l-.014.006-.004.002h-.002a.75.75 0 0 1-.592.001h-.002l-.004-.003-.015-.006a5.528 5.528 0 0 1-.232-.107 14.395 14.395 0 0 1-2.535-1.557C3.564 10.22 1.999 8.558 1.999 6.38L2 6.342Z" />
                </svg>
              </span>
            </label>
            <label className="ml-2 cursor-pointer text-sm" htmlFor="all-filter">
              All
            </label>
          </div>
          <div className="inline-flex items-center">
            <label
              className="relative flex items-center cursor-pointer"
              htmlFor="completed-filter"
            >
              <input
                name="filter"
                type="radio"
                className="peer h-5 w-5 cursor-pointer appearance-none rounded-full border border-slate-300 checked:border-slate-800 transition-all"
                id="completed-filter"
                value="Completed"
                onChange={changingFilt}
              />
              <span className="absolute w-3 h-3 rounded-full opacity-0 peer-checked:opacity-100 transition-opacity duration-200 top-2 left-2 transform -translate-x-1/2 -translate-y-1/2">
                <svg
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  className="w-4 h-4"
                >
                  <path d="M2 6.342a3.375 3.375 0 0 1 6-2.088 3.375 3.375 0 0 1 5.997 2.26c-.063 2.134-1.618 3.76-2.955 4.784a14.437 14.437 0 0 1-2.676 1.61c-.02.01-.038.017-.05.022l-.014.006-.004.002h-.002a.75.75 0 0 1-.592.001h-.002l-.004-.003-.015-.006a5.528 5.528 0 0 1-.232-.107 14.395 14.395 0 0 1-2.535-1.557C3.564 10.22 1.999 8.558 1.999 6.38L2 6.342Z" />
                </svg>
              </span>
            </label>
            <label className="ml-2 cursor-pointer text-sm" htmlFor="completed-filter">
              Completed
            </label>
          </div>
          <div className="inline-flex items-center">
            <label
              className="relative flex items-center cursor-pointer"
              htmlFor="pending-filter"
            >
              <input
                name="filter"
                type="radio"
                className="peer h-5 w-5 cursor-pointer appearance-none rounded-full border border-slate-300 checked:border-slate-800 transition-all"
                id="pending-filter"
                value="Pending"
                onChange={changingFilt}
              />
              <span className="absolute w-3 h-3 rounded-full opacity-0 peer-checked:opacity-100 transition-opacity duration-200 top-2 left-2 transform -translate-x-1/2 -translate-y-1/2">
                <svg
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  className="w-4 h-4"
                >
                  <path d="M2 6.342a3.375 3.375 0 0 1 6-2.088 3.375 3.375 0 0 1 5.997 2.26c-.063 2.134-1.618 3.76-2.955 4.784a14.437 14.437 0 0 1-2.676 1.61c-.02.01-.038.017-.05.022l-.014.006-.004.002h-.002a.75.75 0 0 1-.592.001h-.002l-.004-.003-.015-.006a5.528 5.528 0 0 1-.232-.107 14.395 14.395 0 0 1-2.535-1.557C3.564 10.22 1.999 8.558 1.999 6.38L2 6.342Z" />
                </svg>
              </span>
            </label>
            <label className="ml-2 cursor-pointer text-sm" htmlFor="pending-filter">
              Pending
            </label>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
