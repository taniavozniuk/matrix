import "./App.css";
import { MatrixControl } from "./components/MatrixControl";
import MatrixTable from "./components/MatrixTable";
import { MatrixProvider } from "./context/MatrixProvider";

function App() {
  return (
    <MatrixProvider>
      <div className="main">
        <h2>Interactive Matrix</h2>
        <MatrixControl />
        <MatrixTable />
      </div>
    </MatrixProvider>
  );
}

export default App;
