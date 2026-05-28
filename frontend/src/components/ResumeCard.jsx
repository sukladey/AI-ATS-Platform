function ResumeCard({ score, feedback }) {
  return (
    <div className="bg-white p-5 rounded shadow mt-5">
      <h2 className="text-2xl font-bold">
        ATS Score: {score}
      </h2>

      <p className="mt-3 text-gray-700">
        {feedback}
      </p>
    </div>
  );
}

export default ResumeCard;