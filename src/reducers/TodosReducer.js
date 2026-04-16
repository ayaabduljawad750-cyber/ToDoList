import { v4 as uuidv4 } from "uuid";

export default function TodosReducer(currentTodos, action) {
  switch (action.type) {
    case "getTodos": {
      const storageTodos = JSON.parse(localStorage.getItem("Todos")) ?? [];
      return storageTodos;
    }
    case "Add": { 
      const newTodo = {
        id: uuidv4(),
        title: action.payload.newTitle,
        details: "",
        isCompleted: false,
      };
      const newTodos = [...currentTodos, newTodo];
      localStorage.setItem("Todos", JSON.stringify(newTodos));
      return newTodos;
    }
    case "Delete": {
      const updateTodos = currentTodos.filter(
        (todo) => todo.id !== action.payload.selectTodo.id
      );
      localStorage.setItem("Todos", JSON.stringify(updateTodos));
      return updateTodos;
    }
    case "Update": {
      const updateTodos = currentTodos.map((item) => {
        if (item.id === action.payload.updateTodo.id) {
          item = { ...action.payload.updateTodo };
        }
        return item;
      });
      localStorage.setItem("Todos", JSON.stringify(updateTodos));
      return updateTodos;
    }
    case "StateComplete": {
      const updateTodos = currentTodos.map((todo) => {
        if (todo.id === action.payload.selectedTodo.id) {
          const updatedTodo = {...todo,isCompleted:!todo.isCompleted};
          
          return updatedTodo;
        }
        return todo;
      });
      localStorage.setItem("Todos", JSON.stringify(updateTodos));
      return updateTodos;
    }
    default: {
      throw Error("UnKnown Action" + action.type);
    }
  }
}
