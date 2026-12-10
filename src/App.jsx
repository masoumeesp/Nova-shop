import { RouterProvider } from "react-router";
import { router } from "./router/route";
import UserProvider from "./Context/UserContext";
import { Toaster } from "react-hot-toast";
import ProtectSignInRoute from "./protectSignInRoute/protectSignInRoute";

export default function App() {
  return (
    <>
      {/* برا استفاده تمامی روت ها از context. */}
      {/* context is used for global variables */}
      {/* UserProvider */}
      <UserProvider>
        <Toaster
          position="top-left"
          containerStyle={{
            zIndex: 999999,
            position: "fixed",
          }}
          toastOptions={{
            duration: 3000,
            style: {
              zIndex: 999999,

              fontFamily: "inherit",
            },
          }}
        />
        <ProtectSignInRoute>
          <RouterProvider router={router}>{/* متن خطا */}</RouterProvider>
        </ProtectSignInRoute>
      </UserProvider>
    </>
  );
}
