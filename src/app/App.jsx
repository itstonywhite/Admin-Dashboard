import { Toaster } from "react-hot-toast";
import { RouterProvider } from "react-router";
import router from "./router";

function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            fontFamily: "Inter, sans-serif",
            background: "var(--color-surface)",
            color: "var(--color-zinc-900)",
          },
        }}
      />
    </>
  );
}

export default App;
