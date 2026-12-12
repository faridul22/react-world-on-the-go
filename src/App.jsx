import { Suspense } from "react";
import Countries from "./Components/Countries/Countries";

function App() {
  const countriesPromise = fetch(
    "https://openapi.programming-hero.com/api/all",
  ).then((res) => res.json());
  return (
    <>
      <Suspense fallback={<div>Countries data coming soon...</div>}>
        <Countries countriesPromise={countriesPromise}></Countries>
      </Suspense>
    </>
  );
}

export default App;
