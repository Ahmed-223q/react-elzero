import "./style/Card.css";
function Card({ title = "null", lessons = 0, price = 10 }) {
  return (
    <>
      <div className="course-card">
        <p>Course Name Is: {title}</p>
        <p>Course Lesssons Number Is: {lessons}</p>
        <p>Price Is: {price}</p>
      </div>
    </>
  );
}
export default Card;
