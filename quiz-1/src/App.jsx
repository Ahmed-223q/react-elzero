import "./App.css";
import Header from "./layout/Header";
import Card from "./layout/Card";
import Footer from "./layout/Footer";

function App() {
  return (
    <>
      <Header />
      <main>
        <div className="courses" id="courses">
          <Card title="HTML" lessons={30} price={15} />
          <Card title="CSS" lessons={60} price={35} />
          <Card title="JS" lessons={80} price={50} />
          <Card title="Reactjs" lessons={70} price={40} />
          <Card title="Git" lessons={20} price={15} />
          <Card title="Github" lessons={25} price={20} />
          <Card title="TypeScript" lessons={40} price={30} />
          <Card title="Gulpjs" lessons={20} price={15} />
          <Card />
        </div>
      </main>
      <Footer />
    </>
  );
}

export default App;
