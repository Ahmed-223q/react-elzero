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
          <Card title="html" lessons={10} price={40}>
            <p>has challange</p>
          </Card>
          <Card title="css" lessons={20} price={50}>
            <p>has no challange</p>
          </Card>
          <Card title="js" lessons={30} price={60}>
            <p>has challange</p>
          </Card>{" "}
          <Card >
            <p>has challange</p>
          </Card>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default App;
