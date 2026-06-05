

"use client";
import { axiosPublic } from "@/app/api/constant";
import React, { useEffect, useState } from "react";

const FeedBackForm = ({ onSkip, onSubmit }) => {
  const [questions, setQuestions] = useState([]);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        setLoading(true);
        const response = await axiosPublic.get("/feedback/get-all-feedback");
        const questionsData = response.data?.data || [];
        setQuestions(questionsData);
        const initialFormData = {};
        questionsData.forEach((question) => {
          const fieldName = getFieldName(
            question.question_no,
            question.ques_type
          );
          initialFormData[fieldName] = "";
        });
        setFormData(initialFormData);
      } catch (err) {
        console.error("Error fetching questions:", err);
        setError("Failed to load feedback questions");
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, []);

  const getFieldName = (questionNo, quesType) => {
    return `question_${questionNo}`;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRadioChange = (questionNo, options) => (e) => {
    const fieldName = getFieldName(questionNo, "Y/N");
    const value = e.target.value;

    setFormData((prev) => ({
      ...prev,
      [fieldName]: value,
      ...(value === options?.Option2 && questionNo === 5
        ? { [`${fieldName}_description`]: "" }
        : {}),
    }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    const firstQuestion = questions.find((q) => q.question_no === 1);
    if (firstQuestion) {
      const fieldName = getFieldName(
        firstQuestion.question_no,
        firstQuestion.ques_type
      );
      const firstAnswer = formData[fieldName];

      if (!firstAnswer || firstAnswer.trim() === "") {
        setErrors({ [fieldName]: "This question is required" });
        return;
      }
    }

    setErrors({});

    const payload = questions.map((q) => {
      const fieldName = getFieldName(q.question_no, q.ques_type);
      let answer = "";
      let answer2 = "";

      if (q.ques_type === "Rating") {
        answer = formData[fieldName] ? String(formData[fieldName]) : "";
      } else if (q.ques_type === "Text") {
        answer = formData[fieldName] || "";
      } else if (q.ques_type === "Y/N" || q.ques_type === "A/Y/N") {
        if (formData[fieldName]) {
          answer = formData[fieldName];
          answer2 = formData[`${fieldName}_description`] || "";
        }
      }

      return {
        question_no: q.question_no,
        answer_type: q.ques_type,
        answer: answer || "",
        answer2: answer2 || "",
      };
    });

    try {
      const response = await axiosPublic.post(
        "/feedback/submit-user-feedback",
        payload,
        {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }
      );
      console.log("Submitted successfully:", response.data);

      setSubmitted(true);
      setTimeout(() => {
        onSubmit(formData);
      }, 3000);
    } catch (error) {
      console.error("Error submitting feedback:", error);
    }
  };

  const renderImageStyleRating = (name, value) => (
    <div className="mt-3">
      <div className="flex justify-between items-center mb-2">
        <span className="text-xs text-gray-500">Not Likely</span>
        <span className="text-xs text-gray-500">Extremely Likely</span>
      </div>
      <div className="flex gap-1 justify-between">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((rating) => (
          <label
            key={rating}
            className="cursor-pointer group flex flex-col items-center"
          >
            <input
              type="radio"
              name={name}
              value={rating}
              checked={Number(value) === rating}
              onChange={handleChange}
              className="hidden"
            />
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium transition-all duration-200 ${
                Number(value) === rating
                  ? "bg-blue-500 text-white shadow-lg transform scale-110"
                  : "bg-gray-100 hover:bg-gray-200 text-gray-600 border border-gray-300 hover:border-gray-400"
              }`}
            >
              {rating}
            </div>
          </label>
        ))}
      </div>
    </div>
  );

  const renderQuestion = (question, index) => {
    const fieldName = getFieldName(question.question_no, question.ques_type);
    const value = formData[fieldName] || "";

    const colors = [
      "from-blue-50 to-blue-50 border-gray-100",
      "from-green-50 to-green-50 border-gray-100",
      "from-purple-50 to-purple-50 border-gray-100",
      "from-indigo-50 to-indigo-50 border-gray-100",
      "from-red-50 to-pink-50 border-red-100",
      "from-yellow-50 to-amber-50 border-yellow-200",
      "from-emerald-50 to-green-50 border-emerald-200",
    ];

    const iconColors = [
      "bg-blue-500",
      "bg-green-500",
      "bg-purple-500",
      "bg-indigo-500",
      "bg-red-500",
      "bg-yellow-500",
      "bg-emerald-500",
    ];

    const colorClass = colors[index % colors.length];
    const iconColorClass = iconColors[index % iconColors.length];

    let options = null;
    if (question.ques_type === "Y/N" && question.options) {
      try {
        if (typeof question.options === "string") {
          const optionArray = question.options
            .split(",")
            .map((opt) => opt.trim());
          options = {
            Option1: optionArray[0] || "Yes",
            Option2: optionArray[1] || "No",
          };
        } else if (typeof question.options === "object") {
          options = question.options;
        }
      } catch (e) {
        console.error("Error parsing options:", e);
        options = { Option1: "Yes", Option2: "No" };
      }
    } else if (question.ques_type === "Y/N" || question.ques_type === "A/Y/N") {
      if (question.options) {
        try {
          if (typeof question.options === "string") {
            const optionArray = question.options
              .split(",")
              .map((opt) => opt.trim());
            options = {
              Option1: optionArray[0] || "Yes",
              Option2: optionArray[1] || "No",
              Option3:
                question.ques_type === "A/Y/N"
                  ? optionArray[2] || "Agree"
                  : undefined,
            };
          } else if (typeof question.options === "object") {
            options = question.options;
          }
        } catch (e) {
          console.error("Error parsing options:", e);
          options = {
            Option1: "Yes",
            Option2: "No",
            ...(question.ques_type === "A/Y/N" && { Option3: "Agree" }),
          };
        }
      } else {
        options = {
          Option1: "Yes",
          Option2: "No",
          ...(question.ques_type === "A/Y/N" && { Option3: "Agree" }),
        };
      }
    }

    switch (question.ques_type) {
      case "Rating":
        return (
          <div
            key={question.question_no}
            className={`bg-gradient-to-r ${colorClass} p-4 rounded-xl border`}
          >
            <label className="text-gray-800 text-sm font-semibold flex items-center gap-2">
              <span
                className={`w-5 h-5 ${iconColorClass} rounded-full flex items-center justify-center text-white text-xs`}
              >
                {question.question_no}
              </span>
              {question.question}
            </label>
            {renderImageStyleRating(fieldName, value)}
            {errors[fieldName] && (
              <p className="text-red-500 text-xs mt-1">{errors[fieldName]}</p>
            )}
          </div>
        );

      case "Y/N":
        return (
          <div
            key={question.question_no}
            className={`bg-gradient-to-r ${colorClass} p-4 rounded-xl border`}
          >
            <label className="text-gray-800 text-sm font-semibold block mb-2 flex items-center gap-2">
              <span
                className={`w-5 h-5 ${iconColorClass} rounded-full flex items-center justify-center text-white text-xs`}
              >
                {question.question_no}
              </span>
              {question.question}
            </label>
            <div className="flex gap-3 mt-2">
              {Object.values(options).map((opt, idx) => (
                <label
                  key={idx}
                  className="flex items-center gap-2 cursor-pointer group"
                >
                  <input
                    type="radio"
                    name={fieldName}
                    value={opt}
                    checked={value === opt}
                    onChange={handleRadioChange(question.question_no, options)}
                    className="w-3 h-3 text-blue-500"
                  />
                  <span className="text-gray-700 group-hover:text-gray-900 text-xs font-medium">
                    {opt}
                  </span>
                </label>
              ))}
            </div>

            {value &&
              ((question.ques_type === "Y/N" && value == "Yes") ||
                question.ques_type === "A/Y/N") && (
                <div className="mt-3 bg-blue-50 p-3 rounded-lg border border-blue-200">
                  <label className="text-gray-800 text-xs font-semibold block mb-2">
                    Please describe:
                  </label>
                  <textarea
                    name={`${fieldName}_description`}
                    value={formData[`${fieldName}_description`] || ""}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Add more details..."
                    className="w-full border border-blue-200 rounded-lg p-3 text-xs focus:ring-1 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 resize-none"
                  />
                </div>
              )}
          </div>
        );

      case "Text":
        const isLastQuestion =
          question.question_no ===
          Math.max(...questions.map((q) => q.question_no));

        return (
          <div
            key={question.question_no}
            className={`bg-gradient-to-r ${colorClass} p-4 rounded-xl border`}
          >
            <label className="text-gray-800 text-sm font-semibold block mb-2 flex items-center gap-2">
              <span
                className={`w-5 h-5 ${iconColorClass} rounded-full flex items-center justify-center text-white text-xs`}
              >
                {question.question_no}
              </span>
              {question.question}
            </label>
            <p className="text-gray-600 text-xs mb-2">
              Please share your thoughts
            </p>
            <textarea
              name={fieldName}
              value={value}
              onChange={handleChange}
              rows={3}
              placeholder="Share your feedback..."
              className={`w-full border rounded-lg p-3 text-xs focus:ring-1 focus:border-opacity-60 transition-all duration-200 resize-none ${
                isLastQuestion
                  ? "border-emerald-200 focus:ring-emerald-400 focus:border-emerald-400"
                  : "border-yellow-200 focus:ring-yellow-400 focus:border-yellow-400"
              }`}
            />
          </div>
        );

      default:
        return null;
    }
  };

  if (submitted) {
    return (
      <div className="fixed inset-0 backdrop-blur-sm flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-2xl shadow-2xl p-6 text-center max-w-md">
          <div className="text-green-500 text-4xl mb-4">✅</div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            Thank You!
          </h3>
          <p className="text-gray-600 text-sm mb-4">
            We appreciate your feedback. It helps us improve our service.
          </p>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-green-500 h-2 rounded-full transition-all duration-3000 ease-linear"
              style={{ width: "100%" }}
            ></div>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="fixed inset-0 backdrop-blur-sm flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-2xl shadow-2xl p-6 flex items-center gap-3">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
          <span className="text-gray-600 text-sm font-medium">
            Loading feedback form...
          </span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="fixed inset-0 backdrop-blur-sm flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-2xl shadow-2xl p-6 text-center">
          <div className="text-red-500 text-2xl mb-3">⚠️</div>
          <h3 className="text-sm font-semibold text-gray-800 mb-2">
            Error Loading Form
          </h3>
          <p className="text-gray-600 text-xs mb-4">{error}</p>
          <button
            onClick={onSkip}
            className="px-4 py-2 rounded-lg bg-gray-500 text-white text-xs font-semibold hover:bg-gray-600 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 backdrop-blur-sm flex items-center justify-center p-3 z-50">
      <div className="w-full max-w-2xl max-h-[85vh] bg-white rounded-2xl shadow-2xl flex flex-col">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 px-4 py-4 rounded-t-2xl flex flex-col justify-center items-center text-center">
          <h2 className="text-lg font-bold text-white flex gap-2 items-center">
            <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
              💭
            </div>
            We'd Love Your Feedback
          </h2>
          <p className="text-blue-100 text-xs mt-1">
            Help us improve your experience
          </p>
        </div>

        <div
          className="flex-1 overflow-y-auto px-4 py-4 space-y-4 scrollbar-hide"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            WebkitScrollbar: { display: "none" },
          }}
        >
          <style jsx>{`
            .scrollbar-hide::-webkit-scrollbar {
              display: none;
            }
            .scrollbar-hide {
              -ms-overflow-style: none;
              scrollbar-width: none;
            }
          `}</style>

          {questions
            .sort((a, b) => a.question_no - b.question_no)
            .map((question, index) => renderQuestion(question, index))}
        </div>

        <div className="flex justify-between items-center px-4 py-3 border-t border-gray-200">
          <button
            type="button"
            onClick={onSkip}
            className="px-4 py-2 rounded-lg border border-gray-300 text-gray-600 text-xs font-semibold hover:bg-gray-50 hover:border-gray-400 transition-all duration-200"
          >
            Skip for Now
          </button>
          <button
            type="submit"
            onClick={handleSubmit}
            className="px-6 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-700 text-white text-xs font-semibold hover:from-blue-700 hover:to-indigo-800 transition-all duration-200 shadow-lg shadow-blue-500/30"
          >
            Submit Feedback
          </button>
        </div>
      </div>
    </div>
  );
};

export default FeedBackForm;
