function InterviewCard({ questions }) {
  return (
    <div className="bg-white p-5 rounded shadow mt-5">
      <h2 className="text-2xl font-bold mb-3">
        Interview Questions
      </h2>

      <pre className="whitespace-pre-wrap">
        {questions}
      </pre>
    </div>
  );
}

export default InterviewCard;