import ToDoList from "./components/ToDoList";
import "./App.css";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import SnackbarProvider from "./contexts/SnackbarContext";
import TodosProvider from "./contexts/todosContext";
const theme = createTheme({
  typography: {
    fontFamily: ["myFont"],
  },
  palette: {
    primary: {
      main: "#e65100",
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <SnackbarProvider>
        <div className="App">
          <TodosProvider>
          <ToDoList />
          </TodosProvider>
        </div>
      </SnackbarProvider>
    </ThemeProvider>
  );
}

export default App;
