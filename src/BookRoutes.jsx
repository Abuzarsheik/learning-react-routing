import BookLayout from "./BookLayout";
import { Route, Routes } from "react-router-dom";
import Booklist from "./components/Booklist";
import Book from "./components/Book";
import NewBook from "./components/NewBook";

export default function BookRoutes() {
  return (
    <>
      <Routes>
        <Route element={<BookLayout />}>
          <Route index element={<Booklist />} />
          <Route path=":id" element={<Book />} />
          <Route path="new" element={<NewBook />} />
        </Route>
      </Routes>
    </>
  );
}
