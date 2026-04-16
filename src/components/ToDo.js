import { Typography } from "@mui/material";
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import CardContent from "@mui/material/CardContent";
import CheckIcon from "@mui/icons-material/Check";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import IconButton from "@mui/material/IconButton";
import ModeEditOutlineIcon from "@mui/icons-material/ModeEditOutline";



export default function ToDo({ todo, handleCheck,handleShowDeleteDialog,handleShowUpdateDialog }) {
  

  function handleCheckClick() {
    handleCheck(todo);
  }
  function handleDeleteClick(){
    handleShowDeleteDialog(todo)
  }


    function handleUpdateClick(){
    handleShowUpdateDialog(todo)
  }

  return (
    <>
      
      <Card className="todoCard">
        <CardContent>
          <Grid container spacing={2} className="todoGrid">
            <Grid size={8}>
              <Typography variant="h4" style={{textDecoration:todo.isCompleted?"line-through":"none"}}>{todo.title}</Typography>
              <Typography>{todo.details}</Typography>
            </Grid>
            {/* Actions Buttons */}
            <Grid
              size={4}
              display={"flex"}
              justifyContent={"space-around"}
              alignItems={"center"}
            >
              <IconButton
                className="iconButtonCheck iconButtons"
                aria-label="complete"
                style={{
                  color: todo.isCompleted ? "white" : "#8bc34a",
                  background: todo.isCompleted ? "#8bc34a" : "white",
                  border: "solid #8bc34a 1px",
                }}
                onClick={() => {
                  handleCheckClick();
                }}
              >
                <CheckIcon />
              </IconButton>
              <IconButton
                className="iconButtonEdit iconButtons"
                aria-label="complete"
                style={{
                  color: "#1769aa",
                  background: "white",
                  border: "solid #1769aa 1px",
                }}
                onClick={handleUpdateClick}
              >
                <ModeEditOutlineIcon />
              </IconButton>
              <IconButton
                className="iconButtonDelete iconButtons"
                aria-label="delete"
                style={{
                  color: "#b23c17",
                  background: "white",
                  border: "solid #b23c17 1px",
                }}
                onClick={handleDeleteClick}
              >
                <DeleteOutlineIcon />
              </IconButton>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  );
}
