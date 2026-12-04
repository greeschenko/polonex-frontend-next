import { createMuiTheme } from "@material-ui/core/styles";

// Мінімальна тема для PoC. Далі сюди переноситься поточна тема застосунку.
export const theme = createMuiTheme({
  palette: {
    primary: { main: "#1f4e79" },
    secondary: { main: "#f5a623" },
  },
  typography: {
    fontFamily: "Roboto, Arial, sans-serif",
  },
});
