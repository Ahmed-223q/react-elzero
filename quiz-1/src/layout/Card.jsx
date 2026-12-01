import "./style/Card.css";
function Card({ title = "unknown", lessons = 60, price = 10, children }) {
  // const { title = "unknown", lessons = 60, price = 10 } = courseData;
  console.log(children);

  return (
    <>
      <div className="course-card">
        <p>Course Name Is: {title}</p>
        <p>Course Lesssons Number Is: {lessons}</p>
        <p>Price Is: {price}</p>
        <h2>{children}</h2>
      </div>
    </>
  );
}
export default Card;
