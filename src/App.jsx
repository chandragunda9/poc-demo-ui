import "./App.css";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import OnBoarding from "./components/OnBoarding";
import Login from "./components/Login";
import { useSelector } from "react-redux";

function AuthorizedRoute({ path, children }) {
  const isLoggedIn = useSelector((state) => state.auth.loggedIn);

  if (path === "/login") {
    return isLoggedIn ? <Navigate to={"/"} /> : children;
  }

  return isLoggedIn ? children : <Navigate to={"/login"} />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <AuthorizedRoute path={"/"}>
              <OnBoarding />
            </AuthorizedRoute>
          }
        />

        <Route
          path="/login"
          element={
            <AuthorizedRoute path={"/login"}>
              <Login />
            </AuthorizedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
