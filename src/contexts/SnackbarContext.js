import { createContext, useState, useContext } from "react";
import MySnackbar from "../components/MySnackbar";
const SnackbarContext = createContext({});

const SnackbarProvider = ({ children }) => {
  const [open, setOpen] = useState(false);
  const [messageAndColor, setMessageAndColor] = useState({
    message: "",
    color: "",
  });
  // handle Snackbar functions //
  function showHideSnackbar(message, color) {
    setMessageAndColor({ message, color });
    setOpen(true);
    setTimeout(() => {
      setOpen(false);
    }, 3000);
  }
  function closeSnackbar() {
    setOpen(false);
  }
  // === handle Snackbar functions === //
  return (
    <SnackbarContext.Provider value={{ showHideSnackbar }}>
      <MySnackbar
        open={open}
        messageAndColor={messageAndColor}
        closeSnackbar={closeSnackbar}
      />
      {children}
    </SnackbarContext.Provider>
  );
};

export const useSnackbar = () => {
  return useContext(SnackbarContext);
};
export default SnackbarProvider;
