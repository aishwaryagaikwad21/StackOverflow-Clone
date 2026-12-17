import { useEffect, useState } from "react";
import Mainlayout from "@/layout/Mainlayout";
import axiosInstance from "@/lib/axiosinstance";
import Link from "next/link";

// Import Mainlayout and axiosInstance
// using your existing project paths.

interface Question {
  _id: string;
  questiontitle: string;
  questionbody: string;
}

const Questions = () => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const res = await axiosInstance.get(
          "/question/getallquestion"
        );

        setQuestions(res.data.data);
      } catch (error) {
        console.error(error);
        setError("Failed to fetch questions");
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, []);

  return (
    <Mainlayout>
      <h1 className="text-2xl font-semibold">
        All Questions
      </h1>

      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p>{error}</p>
      ) : questions.length === 0 ? (
        <p>No questions available</p>
      ) : (
        questions.map((question) => (
          <div key={question._id} className="p-4 border-b">
            <Link href={`/question/${question._id}`}>
              {question.questiontitle}
            </Link>
          </div>
        ))
      )}
    </Mainlayout>
  );
};

export default Questions;