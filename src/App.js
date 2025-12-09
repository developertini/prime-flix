import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css'
import RoutesApp from "./routes";

function App() {
  return (
    <div className="App">
      <div>
        <ToastContainer autoClose={3000}/>
        <RoutesApp />
      </div>
    </div>
  );
}

export default App;
