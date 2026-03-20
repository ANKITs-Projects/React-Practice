import { useContext } from "react";
import { themeContext } from "./context";
import { Prism } from "react-syntax-highlighter";
import { oneDark, oneLight } from "react-syntax-highlighter/dist/esm/styles/prism";

export const Theme = () => {
  const { theme, setTheme } = useContext(themeContext);
  const code = `{/*In ThemeContext.jsx {Create context} */}
    export const themeContext = createContext()
  
    export const ThemeProvider = (props) => {
        const [theme, setTheme] = useState("light")
        return (
            <themeContext.Provider value = {{theme, setTheme}}  >
                {props.children}
            </themeContext.Provider>
        )
    }

{/*In main.jsx {Provide Context} */}
    <ThemeProvider>
      <Theme/>
    </ThemeProvider>

{/*In Theme.jsx {Consume Context} */}
    const { theme, setTheme } = useContext(themeContext);
`;
  return (
    <div
      className={`h-screen flex flex-col p-2 items-center gap-4 ${theme == "dark" ? "bg-zinc-700 text-zinc-100" : "bg-zinc-100"}`}
    >
      <h1 className="text-3xl font-bold">Theme Project</h1>
      <p className="w-[80%] text-md">
        This example demonstrates how to toggle a theme using the Context API.
        First, a context is created using createContext() and named
        themeContext. Then, a ThemeProvider component is defined, which returns
        JSX. Inside this component, the themeContext.Provider is used to wrap
        its children and provide a value object containing the theme state and
        the setTheme function. This allows any nested component to access and
        update the theme without prop drilling. Finally, the context is consumed
        in a component using useContext(themeContext), where theme and setTheme
        are extracted and used to toggle between themes.
      </p>
      <Prism language="jsx"
  style={theme === "dark" ? oneDark : oneLight}>
        {code}
        </Prism> 
      <h3 className="text-2xl uppercase">{theme}</h3>
      <button
        className="bg-blue-600 rounded-xl p-1 border-b-black hover:bg-blue-800"
        onClick={() => setTheme((pre) => (pre == "dark" ? "light" : "dark"))}
      >
        Toggle Theme
      </button>
    </div>
  );
};
