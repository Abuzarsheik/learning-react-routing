import { useOutletContext, useParams } from "react-router-dom";

export default function Book() {
  const hello = useOutletContext();
  const { id } = useParams();
  return (
    <>
      <h1>
        Book {id} {hello.Hello}{" "}
      </h1>
    </>
  );
}
