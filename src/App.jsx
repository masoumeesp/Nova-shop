import { RouterProvider } from "react-router";
import { router } from "./router/route";
import UserProvider from "./Context/UserContext";

export default function App() {
  return (
    <>
      {/* برا استفاده تمامی روت ها از context. */}
      {/* context is used for global variables */}
      {/* UserProvider */}
      <UserProvider>
        <RouterProvider router={router}>
          {/* متن خطا */}
          {/* <Toaster></Toaster> */}
        </RouterProvider>
      </UserProvider>
    </>
  );
}
