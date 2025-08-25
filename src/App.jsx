// src/App.jsx
import Header from './components/Header';
import Card from './components/Card';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Card
          image="https://via.placeholder.com/300"
          title="Título do Card"
          description="Esta é a descrição do card. É possível reutilizá-lo com outras informações."
        />
        <Card
          image="https://via.placeholder.com/300"
          title="Outro Card"
          description="Mais um card para mostrar como props funcionam!"
        />
      </main>
      <Footer />
    </div>
  );
}

export default App;
