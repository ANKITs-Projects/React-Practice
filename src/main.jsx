import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { Theme } from "./Theme project/Theme.jsx";
import { ThemeProvider } from "./Theme project/context.jsx";
import { Provider } from "react-redux";
import todoStore from "./Todo app/stroe.js";
import { TodoApp } from "./Todo app/TodoApp.jsx";

createRoot(document.getElementById("root")).render(
  <>
    {/* 
    Theme Project with ConttextApi
    <ThemeProvider>
      <Theme/>
    </ThemeProvider> 
  */}
    {/* Todo app Project with redux */}
    <Provider store={todoStore}>
      <TodoApp />
    </Provider>
  </>,
);
