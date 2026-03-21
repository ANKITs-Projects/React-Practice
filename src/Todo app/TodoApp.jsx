import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodo, deleteTodo, toggleTodo } from "./slice";

import { MdDelete } from "react-icons/md";
import { FaCheck } from "react-icons/fa";
import { Prism } from "react-syntax-highlighter";

export const TodoApp = () => {
  const [todo, setTodo] = useState();
  const todos = useSelector((state) => state.todo);
  const dispatce = useDispatch();

  const handleClick = () => {
    if(todo.length == 0) {
        alert("Todo must not be empty!")
        return
    }
    dispatce(addTodo(todo))
    setTodo("")
  }
  return (
    <div className="h-screen bg-gray-400 flex flex-col items-center">
        <Prism language="jsx">{code}</Prism>
      <h1 className="text-4xl font-bold my-5">Todo app</h1>
      <div className="w-[80%] h-[30%] flex flex-col flex-wrap items-center ">
        <h3 className="text-xl font-bold text-center">Add Todo</h3>
        <input
          className="border-2 rounded-2xl bg-pink-200 p-1.5 m-1.5 focus:bg-amber-50"
          type="text"
          placeholder="Enter todo"
          value={todo}
          onChange={(e) => setTodo(e.target.value)}
        />
        <button
          className="border-2 rounded-full px-1 bg-blue-400 hover:bg-blue-500 text-lg font-bold text-white"
          onClick={handleClick}
        >
          Add Todo
        </button>
      </div>

      <div className="w-[50%]">
        <h3 className="text-xl text-center font-bold">Todo List</h3>
        <ul className="flex flex-col items-start gap-1 mt-2 w-full">
          {todos.length > 0 ?
            todos.map((todo) => {
              return (
                <li key={todo.id} className="flex border-2 rounded-md p-1 w-full">
                  <span className="text-[18px] flex-1 mr-5 my-auto">{todo.task}</span>
                  <FaCheck
                    className={`my-auto ${todo.isCompleted ? "text-green-500" : "text-red-600"}`}
                    onClick={() => dispatce(toggleTodo(todo.id))}
                  />
                  <MdDelete
                    className="my-auto ml-1"
                    onClick={() => dispatce(deleteTodo(todo.id))}
                  />
                </li>
              );
            }) : <h5 className="text-[18px] mx-auto">No todo</h5>}
        </ul>
      </div>
    </div>
  );
};


const code = `{/* {Create slice} */}
    const todoSlice = createSlice({name,initialState,reducers : {actions eg addTodo, toggleTodo, deleteTodo}})
    export const {addTodo, toggleTodo, deleteTodo} = todoSlice.actions {/* export the action for dispatch() */}
    export default todoSlice.reducer {/* export the reducer for store */}
{/* {Create store} */}
    const todoStore = configureStore({reducer:{todo : todoReducer}
})
{/* {Provide store} */}
    <Provider store={todoStore}> <TodoApp /> </Provider>
{/* {Consume reducer} */}
    const todos = useSelector((state) => state.todo); {/* to get initialState */}
    const dispatce = useDispatch(); {/* use to perform action */}
`;