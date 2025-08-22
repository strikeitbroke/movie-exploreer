import { useState } from "react";
import Card from "./components/Card";
import SearchBar from "./components/SearchBar";
import type { Movie, MovieResponse } from "./api/types";

function App() {
  const [state, setState] = useState<MovieResponse>({
    page: 1,
    total_pages: 0,
    total_results: 0,
    results: [],
  });
  function handleOnResult(res: any) {
    setState(res);
  }
  return (
    <>
      <SearchBar onResult={handleOnResult} />

      <div className="grid grid-cols-3 gap-4 p-5">
        {state.results.map((movie: Movie, index: number) => {
          return (
            <div className="..." key={index}>
              <Card title={movie.title} description={movie.overview} />
            </div>
          );
        })}
      </div>
    </>
  );
}

export default App;
