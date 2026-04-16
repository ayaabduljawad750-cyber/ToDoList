import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { useState, useEffect } from "react";

export default function DialogUpdate({ open, onClose,todo, handleConfirmUpdate }) {
  const [InputTodo, setInputTodo] = useState(todo);
  useEffect(()=>{
    setInputTodo(todo)
  },[todo])
  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Edit Task</DialogTitle>
      <DialogContent sx={{ paddingBottom: 0 }}>
        <div>
          <TextField
            autoFocus
            margin="dense"
            id="title"
            name="title"
            label="Title Task"
            type="text"
            fullWidth
            variant="standard"
            value={InputTodo.title}
            onChange={(e) => {
              setInputTodo({ ...InputTodo, title: e.target.value });
            }}
          />
          <TextField
            autoFocus
            margin="dense"
            id="details"
            name="details"
            label="Details"
            type="text"
            fullWidth
            variant="standard"
            value={InputTodo.details}
            onChange={(e) => {
              setInputTodo({ ...InputTodo, details: e.target.value });
            }}
          />
          <DialogActions>
            <Button onClick={onClose}>Cancel</Button>
            <Button
              onClick={() => {
                handleConfirmUpdate(InputTodo);
              }}
            >
              Edit
            </Button>
          </DialogActions>
        </div>
      </DialogContent>
    </Dialog>
  );
}
