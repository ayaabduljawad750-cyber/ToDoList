import Snackbar from "@mui/material/Snackbar";

import Alert from "@mui/material/Alert";
export default function MySnackbar({ open, messageAndColor, closeSnackbar }) {
  return (
    <div>
      <Snackbar open={open} message="Note archived">
        <Alert
          onClose={() => {
            closeSnackbar();
          }}
          severity="success"
          style={{ background: messageAndColor.color }}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {messageAndColor.message}
        </Alert>
      </Snackbar>
    </div>
  );
}
