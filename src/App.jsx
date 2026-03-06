import Header from './components/Header';
import Footer from './components/Footer';
import Card from './components/Card';
import './App.css';

function App() {
  return (
    <div className="main-layout">
      <Header />
      
      <div className="cards-grid">
        <Card />
        <Card />
        <Card />
        <Card />
      </div>

      <Footer />
    </div>
  );
}

export default App;
