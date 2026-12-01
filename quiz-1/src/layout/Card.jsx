import "./style/Card.css";
function Card({ title, lessons, price, children }) {
  // let newTitle;
  // let newLessons;
  // let newPrice;
  // if (title === undefined || lessons === undefined || price === undefined) {
  //   newTitle = "No Title";
  //   newLessons = 0;
  //   newPrice = "free";
  // } else {
  //   newTitle = title;
  //   newLessons = lessons;
  //   newPrice = price;
  // }
  //
  return (
    <>
      <div className="course-card">
        {/* <p>Course Name Is: {newTitle}</p> */}
        <p>Course Name Is: {title === undefined ? "No Title" : title}</p>
        {/* <p>Course Lesssons Number Is: {newLessons}</p> */}
        <p>Course Lesssons Number Is: {lessons === undefined ? "0" : lessons}</p>
        {/* <p>Price Is: {newPrice}</p> */}
        <p>Price Is: {price === undefined ? "free" : price}</p>
        <h2>{children}</h2>
      </div>
    </>
  );
}
export default Card;
