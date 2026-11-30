import "./style/Card.css";
function Card(courseDetails) {
  return (
    <>
      <div className="course-card">
        <p>Course Name Is: {courseDetails.title}</p>
        <p>Course Lesssons Number Is: {courseDetails.lessons}</p>
        <p>Price Is: {courseDetails.price}</p>
      </div>
    </>
  );
}
export default Card;
