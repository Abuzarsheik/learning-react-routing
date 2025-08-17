import "./App.css";
import { Route, Routes, NavLink } from "react-router-dom";
import Home from "./components/Home";

import NotFound from "./components/NotFound";
import BookRoutes from "./BookRoutes";

function App() {
  return (
    <>
      <header>
        <nav>
          <ul>
            <li>
              <NavLink to="/" className="nav-link">
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/Booklist" className="nav-link">
                BookList
              </NavLink>
            </li>
          </ul>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Booklist/*" element={<BookRoutes />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </header>
    </>
  );
}

export default App;
