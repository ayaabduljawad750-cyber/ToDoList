import { createContext, useContext, useReducer } from "react";
import TodosReducer from "../reducers/TodosReducer";
export const TodosContext = createContext([]);
const TodosProvider = ({ children }) => {
  const [todos, todosDispatch] = useReducer(TodosReducer, []);
  return (
    <TodosContext.Provider value={{ todos, dispatch: todosDispatch }}>
      {children}
    </TodosContext.Provider>
  );
};
export const useTodos = () => {
  return useContext(TodosContext);
};
export default TodosProvider;
