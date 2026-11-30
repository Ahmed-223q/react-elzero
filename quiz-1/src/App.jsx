import "./App.css";
import Header from "./layout/Header";
import Card from "./layout/Card";
import Footer from "./layout/Footer";

function App() {
  const course = {
    title: "css",
    lessons: 50,
    price: 20,
  };
  return (
    <>
      <Header />
      <main>
        <div className="courses" id="courses">
          {/* <Card title="HTML" lessons={30} price={15} /> */}
          {/* <Card courseData={{ title: "css", lessons: 50, price: 20 }} /> */}
          {/* <Card title={course.title} lessons={course.lessons} /> */}
          <Card {...course} duration={40}/>
          <Card courseData={{}} />
          <Card courseData />
        </div>
      </main>
      <Footer />
    </>
  );
}

export default App;
