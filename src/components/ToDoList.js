import Card from "@mui/material/Card";
import Container from "@mui/material/Container";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import ToDo from "./ToDo";
import Divider from "@mui/material/Divider";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import DialogDelete from "./DialogDelete";
import DialogUpdate from "./DialogUpdate";

import { useState, useEffect, useMemo } from "react";
import { useTodos } from "../contexts/todosContext";
import { useSnackbar } from "../contexts/SnackbarContext";

export default function ToDoList() {
  const [titleInput, setTitleInput] = useState("");
  const { todos, dispatch } = useTodos();
  const [displayedTodos, setDisplayedTodos] = useState("all");
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showUpdateDialog, setShowUpdateDialog] = useState(false);
  const [todoSelected, setTodoSelected] = useState({});
  const handleSnackbar = useSnackbar();

  // filtration arrays //
  const completedTodos = useMemo(() => {
    return todos.filter((todo) => todo.isCompleted);
  }, [todos]);
  const notCompletedTodos = useMemo(() => {
    return todos.filter((todo) => !todo.isCompleted);
  }, [todos]);
  let todosToBeRendered = todos;
  if (displayedTodos === "completed") {
    todosToBeRendered = completedTodos;
  } else if (displayedTodos === "notCompleted") {
    todosToBeRendered = notCompletedTodos;
  } else {
    todosToBeRendered = todos;
  }
  // === filtration arrays === //

  // handle state of todo if it is Completed or not //
  function handleCheckClick(todo) {
    dispatch({ type: "StateComplete", payload: { selectedTodo: todo } });
    if (!todo.isCompleted) {
      handleSnackbar.showHideSnackbar(
        "Tha task has been added from the completed tasks.",
        "success"
      );
    } else {
      handleSnackbar.showHideSnackbar(
        "Tha task has been removed from the completed tasks.",
        "#d32f2f"
      );
    }
  }
  // === handle state of todo if it is Completed or not === //

  // delete Dialog //
  function handleDeleteDialog(selectTodo) {
    setShowDeleteDialog(true);
    setTodoSelected(selectTodo);
  }
  function handleOnCloseDelete() {
    setShowDeleteDialog(false);
  }
  function handleConfirmDelete() {
    dispatch({ type: "Delete", payload: { selectTodo: todoSelected } });
    setShowDeleteDialog(false);
    handleSnackbar.showHideSnackbar(
      "The task has been removed from the task list",
      "#d32f2f"
    );
  }
  // === delete Dialog === //

  //  update Dialog  //
  function handleOnCloseUpdate() {
    setShowUpdateDialog(false);
  }
  function handleShowUpdateDialog(selectTodo) {
    setTodoSelected(selectTodo);
    setShowUpdateDialog(true);
  }
  function handleConfirmUpdate(updateTodoInput) {
    dispatch({ type: "Update", payload: { updateTodo: updateTodoInput } });
    setShowUpdateDialog(false);
    handleSnackbar.showHideSnackbar("The task has been edited", "#1769aa");
  }
  //  === update Dialog === //

  // convert todos to Jsx for display //
  const todosJsx = todosToBeRendered.map((todo) => {
    return (
      <ToDo
        key={todo.id}
        todo={todo}
        handleCheck={handleCheckClick}
        handleShowDeleteDialog={handleDeleteDialog}
        handleShowUpdateDialog={handleShowUpdateDialog}
      />
    );
  });
  // === convert todos to Jsx for display === //

  // take data of todos from localStorage in first Render //
  useEffect(() => {
    dispatch({ type: "getTodos" });
  }, [dispatch]);
  // === take data of todos from localStorage in first Render === //

  // Add new todo //
  function handleAddClick() {
    dispatch({ type: "Add", payload: { newTitle: titleInput } });
    setTitleInput("");
    handleSnackbar.showHideSnackbar(
      "The task has been added to the task list.",
      "#ff9800"
    );
  }
  // === Add new todo === //

  // handle displayed tasks if is all tasks or Completed or not //
  function handleChangeDisplayed(e) {
    setDisplayedTodos(e.target.value);
  }
  // === handle displayed tasks if is all tasks or Completed or not === //
  return (
    <>
      <DialogDelete
        open={showDeleteDialog}
        onClose={handleOnCloseDelete}
        handleConfirmDelete={handleConfirmDelete}
      />
      {showUpdateDialog ? (
        <DialogUpdate
          open={showUpdateDialog}
          onClose={handleOnCloseUpdate}
          handleConfirmUpdate={handleConfirmUpdate}
          todo={todoSelected}
        />
      ) : (
        <></>
      )}

      <Container maxWidth="sm">
        <Card sx={{ minWidth: 275 }}>
          <CardContent>
            {/* title project */}
            <Typography variant="h2">My Tasks</Typography>
            {/* === title project === */}
            <Divider />
            {/* Filter Buttons */}
            <ToggleButtonGroup
              exclusive
              aria-label="text alignment"
              value={displayedTodos}
              style={{ marginTop: "20px" }}
              color="primary"
              onChange={handleChangeDisplayed}
            >
              <ToggleButton value="all" aria-label="left aligned">
                All
              </ToggleButton>
              <ToggleButton value="completed" aria-label="centered">
                I did it
              </ToggleButton>
              <ToggleButton value="notCompleted" aria-label="right aligned">
                I did not it
              </ToggleButton>
            </ToggleButtonGroup>
            {/* === Filter Buttons === */}
            {/* All todos */}
            <div
              style={{
                maxHeight: "45vh",
                overflowY: "scroll",
              }}
            >
              {todosJsx}
            </div>
            {/* === All Todos === */}
            <Divider />
            {/* Add new toDo */}
            <Grid container style={{ marginTop: "20px" }} spacing={2}>
              <Grid size={8}>
                <TextField
                  id="outlined-basic"
                  label="Title ToDo"
                  variant="outlined"
                  style={{ width: "100%" }}
                  value={titleInput}
                  onChange={(e) => {
                    setTitleInput(e.target.value);
                  }}
                />
              </Grid>
              <Grid size={4}>
                <Button
                  variant="contained"
                  style={{ width: "100%", height: "100%" }}
                  onClick={() => {
                    handleAddClick();
                  }}
                  disabled={titleInput.length === 0}
                >
                  Add
                </Button>
              </Grid>
            </Grid>
            {/* === Add new toDo === */}
          </CardContent>
        </Card>
      </Container>
    </>
  );
}
