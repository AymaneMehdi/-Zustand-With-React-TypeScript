import Counter from "./components/Counter";
import TodoList from "./components/TodoList";
import ApiData from "./components/ApiData";
import "./App.css";

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Zustand + React</h1>
        <p>Global State Management with Async Data Fetching</p>
      </header>

      <main className="app-main">
        <div className="container">
          <Counter />
          <TodoList />
          <ApiData />
        </div>
      </main>

      <footer className="app-footer">
        <p>Built with React, Zustand, and Vite</p>
      </footer>
    </div>
  );
}

export default App;
