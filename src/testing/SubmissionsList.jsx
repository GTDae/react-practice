import Submission from "./Submission.jsx";

// Modelled on the component the lesson walks through. Three things to test:
// the user's own submission first, the rest sorted by likes or a message
// when there are none, and a link to all submissions when a path is given.
export default function SubmissionsList({ submissions, userSubmission, allSubmissionsPath, onFlag }) {
  const sorted = [...submissions].sort((a, b) => b.likes - a.likes);

  return (
    <section>
      <h2>Solutions</h2>
      {userSubmission && <Submission submission={userSubmission} onFlag={onFlag} />}
      {sorted.length > 0 ? (
        sorted.map((submission) => (
          <Submission key={submission.id} submission={submission} onFlag={onFlag} />
        ))
      ) : (
        <h3>No submissions yet, be the first!</h3>
      )}
      {allSubmissionsPath && (
        <p>
          <a href={allSubmissionsPath}>View full list of solutions</a>
        </p>
      )}
    </section>
  );
}
