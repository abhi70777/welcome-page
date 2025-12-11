import { useEffect } from "react";

export default function App() {
  useEffect(() => {
    console.log("Welcome message displayed.");
  }, []);

  return (
    <h1>Hello, user! Welcome to our site.</h1>
  );
}
