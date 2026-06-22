import 'bootstrap/dist/css/bootstrap.min.css';
import Home from './pages/Home';
import About from './pages/About'; // 👈 Import the new page

function App() {
  return (
    <div>
      <Home />
      <hr className="border-0 opacity-10 bg-secondary mx-auto" style={{ width: '80%', height: '1px' }} />
      <About /> {/* 👈 Render it right underneath */}
    </div>
  );
}

export default App;