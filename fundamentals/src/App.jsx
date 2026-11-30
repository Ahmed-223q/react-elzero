import "./App.css";
import CourseCard from "./components/courseCard";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";

function App() {
  return (
    <>
      <Header />

      <CourseCard title="react" lessons={60} price={50} />
      <CourseCard title="java" lessons={70} price={40} />
      <CourseCard title="css" lessons={80} price={30} />

      <Footer />
    </>
  );
}
export default App;
