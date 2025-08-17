import { Link, Outlet } from "react-router-dom";

export default function BookLayout() {
  return (
    <div style={{ display: "flex", flexDirection: "column", fontSize: "20px" }}>
      <Link to="/Booklist/1">Book</Link>
      <Link to="/Booklist/2">Book</Link>
      <Link to="/Booklist/new">New Book</Link>
      <Outlet context={{ Hello: "world" }} />
    </div>
  );
}
