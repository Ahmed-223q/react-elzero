import "./style/Card.css";
function Card(courseData) {
  // console.log(courseData);
  // console.log(courseData.courseData); if you write a {}
  // console.log(courseData.courseData.title);
  // const { title, lessons, price } = courseData.courseData; if you write a {}
  const { title = "unknown", lessons = 60, price = 10 } = courseData;
  console.log(courseData)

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
