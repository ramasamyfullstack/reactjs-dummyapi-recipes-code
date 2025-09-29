import './App.css';
import RecipeCollection from './RecipeCollection';

function App() {
  return (
    <div>
     <RecipeCollection />
    </div>
  );
}

export default App;


///////////////////////////////////////


// import React, { useState } from "react";
// import NewsList from "./components/NewsList";
// import SearchBar from "./components/SearchBar";
// import "./App.css";

// function App() {
//   const [query, setQuery] = useState("tesla");

//   const handleSearch = (q) => {
//     setQuery(q);
//   };

//   return (
//     <div className="App">
//       <header className="app-header">
//         <h1>News Explorer</h1>
//         <SearchBar onSearch={handleSearch} />
//       </header>
//       <main>
//         <NewsList query={query} />
//       </main>
//     </div>
//   );
// }

// export default App;
