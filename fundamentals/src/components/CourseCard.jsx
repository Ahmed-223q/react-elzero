function CourseCard(data) {
  return (
    <div>
      <p>Course Name Is: {data.title}</p>
      <p>Course Lessons Number Is: {data.lessons}</p>
      <p>Price Is: {data.price}</p>
    </div>
  );
}
export default CourseCard;
