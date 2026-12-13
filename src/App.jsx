import { Suspense } from "react";
import Countries from "./Components/Countries/Countries";

function App() {
  const countriesPromise = fetch(
    "https://openapi.programming-hero.com/api/all",
  ).then((res) => res.json());
  return (
    <>
      <Suspense
        fallback={
          <div
            className="loading-container"
            role="status"
            aria-label="Loading countries"
          >
            <span className="loading loading-ring loading-xs"></span>
            <span className="loading loading-ring loading-sm"></span>
            <span className="loading loading-ring loading-md"></span>
            <span className="loading loading-ring loading-lg"></span>
            <span className="loading loading-ring loading-xl"></span>
            <span className="loading loading-ring loading-lg"></span>
            <span className="loading loading-ring loading-md"></span>
            <span className="loading loading-ring loading-sm"></span>
            <span className="loading loading-ring loading-xs"></span>
          </div>
        }
      >
        <Countries countriesPromise={countriesPromise}></Countries>
      </Suspense>
    </>
  );
}

export default App;
