import "./App.css";
import Header from "./layout/Header";
import Card from "./layout/Card";
import Footer from "./layout/Footer";

function App() {
  const cssCourse = {
    title: "css",
    lessons: 50,
    price: 20,
  };
  const htmlCourse = {
    title: "html",
    lessons: 30,
    price: 15,
  };
  return (
    <>
      <Header />
      <main>
        <Card {...htmlCourse} duration={20}>
          <a href="https://www.w3schools.com/html/">HTML</a>
        </Card>
        <div className="courses" id="courses">
          <Card {...cssCourse} duration={40}>
            <a href="https://www.w3schools.com/css/">CSS</a>
          </Card>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default App;
