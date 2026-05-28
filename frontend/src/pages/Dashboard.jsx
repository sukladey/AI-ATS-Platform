import { useState } from "react";

import API from "../api/api";

import Navbar from "../components/Navbar";

import ResumeCard from "../components/ResumeCard";

import InterviewCard from "../components/InterviewCard";

function Dashboard() {
  const [resume, setResume] = useState(null);

  const [result, setResult] = useState(null);

  const [role, setRole] = useState("");

  const [questions, setQuestions] = useState("");

  const uploadResume = async () => {
    try {
      const formData = new FormData();

      formData.append("resume", resume);

      const res = await API.post(
        "/resume/upload",
        formData
      );

      setResult(res.data);
    } catch (error) {
      console.log(error);
      alert("Resume Upload Failed");
    }
  };

  const generateQuestions = async () => {
    try {
      const res = await API.post(
        "/interview/generate",
        {
          role,
        }
      );

      setQuestions(res.data.questions);
    } catch (error) {
      console.log(error);
      alert("Question Generation Failed");
    }
  };

  return (
    <div>
      <Navbar />

      <div className="p-10">
        <h1 className="text-4xl font-bold mb-10">
          Dashboard
        </h1>

        <div className="bg-white p-5 rounded shadow mb-10">
          <h2 className="text-2xl font-bold mb-5">
            Upload Resume
          </h2>

          <input
            type="file"
            onChange={(e) =>
              setResume(e.target.files[0])
            }
          />

          <button
            onClick={uploadResume}
            className="bg-green-600 text-white px-5 py-2 rounded ml-5"
          >
            Analyze Resume
          </button>

          {result && (
            <ResumeCard
              score={result.score}
              feedback={result.feedback}
            />
          )}
        </div>

        <div className="bg-white p-5 rounded shadow">
          <h2 className="text-2xl font-bold mb-5">
            AI Interview Generator
          </h2>

          <input
            type="text"
            placeholder="Enter Role"
            className="border p-3 mr-5"
            onChange={(e) =>
              setRole(e.target.value)
            }
          />

          <button
            onClick={generateQuestions}
            className="bg-green-600 text-white px-5 py-2 rounded"
          >
            Generate
          </button>

          {questions && (
            <InterviewCard
              questions={questions}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;