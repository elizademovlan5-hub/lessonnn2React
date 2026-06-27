function Feedback(props) {
  return (
    <div className="feedback">
      <h2>Feedback</h2>

      {props.comments.map(function (comment, index) {
        return <p key={index}>{comment}</p>;
      })}
    </div>
  );
}

export default Feedback;