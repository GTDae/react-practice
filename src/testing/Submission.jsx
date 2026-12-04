// A child with some weight to it: it formats a date and has a button.
// SubmissionsList's tests swap it for a stand-in. Its own behaviour is
// tested here in its own file.
export default function Submission({ submission, onFlag }) {
  const date = new Date(submission.date).toLocaleDateString("en-ZA", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <article>
      <h3>{submission.author}</h3>
      <p>
        {submission.likes} likes, submitted {date}
      </p>
      <button type="button" onClick={() => onFlag(submission.id)}>
        Flag {submission.author}
      </button>
    </article>
  );
}
