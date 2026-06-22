import 'bootstrap/dist/css/bootstrap.min.css';
import Home from './pages/Home'; // 👈 Line 1: Import your new component

function App() {
  return (
    <div>
      <Home /> {/* 👈 Line 2: Drop it in like a custom HTML tag */}
    </div>
  );
}

export default App;
