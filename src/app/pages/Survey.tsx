import { useState } from "react";
import { CheckCircle2, Star } from "lucide-react";
import { motion } from "motion/react";

interface SurveyQuestion {
  id: string;
  question: string;
  type: "radio" | "checkbox" | "text";
  options?: string[];
}

const surveyQuestions: SurveyQuestion[] = [
  {
    id: "age_range",
    question: "What is your age range?",
    type: "radio",
    options: [
      "18-25",
      "26-37",
      "38-50",
      "51+",
    ],
  },
  {
    id: "housing_quality",
    question: "How would you rate the quality of housing in Arbourthorne?",
    type: "radio",
    options: ["Excellent", "Good", "Fair", "Poor", "Bad"],
  },
  {
    id: "safety_concern",
    question: "How safe do you feel in your neighborhood?",
    type: "radio",
    options: ["Excellent", "Good", "Fair", "Poor", "Bad"],
  },
  {
    id: "community_services",
    question: "How would you rate access to community services?",
    type: "radio",
    options: ["Excellent", "Good", "Fair", "Poor", "Bad"],
  },
  {
    id: "financial_inclusion",
    question: "How accessible are financial services in your area?",
    type: "radio",
    options: ["Excellent", "Good", "Fair", "Poor", "Bad"],
  },
  {
    id: "main_issues",
    question: "What are the main issues affecting your community? (Select all that apply)",
    type: "checkbox",
    options: [
      "Housing conditions",
      "Community safety",
      "Access to financial services",
      "Public transportation",
      "Green spaces",
      "Healthcare access",
    ],
  },
  {
    id: "priority_improvement",
    question: "Which area should be the top priority for improvement?",
    type: "radio",
    options: [
      "Housing quality",
      "Safety measures",
      "Financial inclusion programs",
      "Community facilities",
      "Other",
    ],
  },
  {
    id: "additional_feedback",
    question: "Any additional feedback or suggestions?",
    type: "text",
  },
];

export default function Survey() {
  const [responses, setResponses] = useState<Record<string, string | string[]>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleRadioChange = (questionId: string, value: string) => {
    setResponses((prev) => ({ ...prev, [questionId]: value }));
  };

  const handleCheckboxChange = (questionId: string, value: string) => {
    const currentValues = (responses[questionId] as string[]) || [];
    const newValues = currentValues.includes(value)
      ? currentValues.filter((v) => v !== value)
      : [...currentValues, value];
    setResponses((prev) => ({ ...prev, [questionId]: newValues }));
  };

  const handleTextChange = (questionId: string, value: string) => {
    setResponses((prev) => ({ ...prev, [questionId]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // TODO: This will send data to Supabase backend once connected
    console.log("Survey responses:", responses);

    // For now, simulate submission
    setSubmitted(true);

    // Reset after 3 seconds
    setTimeout(() => {
      setResponses({});
      setSubmitted(false);
    }, 3000);
  };

  const getRatingColor = (option: string) => {
    const colors = {
      Excellent: "#10B981",
      Good: "#84CC16",
      Fair: "#F59E0B",
      Poor: "#F97316",
      Bad: "#EF4444",
    };
    return colors[option as keyof typeof colors] || "#F4B41A";
  };

  if (submitted) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-6" style={{ backgroundColor: '#FFF8E7' }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          >
            <CheckCircle2 size={80} className="mx-auto mb-4" style={{ color: '#F4B41A' }} />
          </motion.div>
          <h2 className="mb-2" style={{ color: '#5C3D2E' }}>Thank You!</h2>
          <p className="opacity-70" style={{ color: '#5C3D2E' }}>
            Your response has been recorded and will help improve our community.
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="px-6 py-8 pb-24" style={{ backgroundColor: '#FFF8E7' }}>
      <div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <div className="inline-block px-5 py-3 rounded-full mb-4 shadow-sm" style={{ backgroundColor: '#F4B41A' }}>
            <h1 style={{ color: 'white' }}>Community Survey</h1>
          </div>
          <p className="leading-relaxed opacity-90 text-lg" style={{ color: '#5C3D2E' }}>
            Your feedback helps us understand community needs and prioritize improvements. All responses are anonymous.
          </p>
        </motion.div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {surveyQuestions.map((q, index) => (
          <motion.div
            key={q.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="p-6 rounded-xl shadow-sm"
            style={{ backgroundColor: 'white' }}
          >
            <p className="mb-5" style={{ color: '#5C3D2E' }}>
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full mr-3 shadow-sm" style={{ backgroundColor: '#F4B41A', color: 'white' }}>
                {index + 1}
              </span>
              {q.question}
            </p>

            {q.type === "radio" && q.options && (
              <div className="space-y-3 ml-11">
                {q.options.map((option) => {
                  const isSelected = responses[q.id] === option;
                  const isRating = ["Excellent", "Good", "Fair", "Poor", "Bad"].includes(option);
                  return (
                    <motion.label
                      key={option}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex items-center gap-3 p-4 rounded-lg cursor-pointer transition-all"
                      style={{
                        backgroundColor: isSelected ? `${getRatingColor(option)}15` : '#FFF8E7',
                        border: isSelected ? `2px solid ${getRatingColor(option)}` : '2px solid transparent',
                      }}
                    >
                      <input
                        type="radio"
                        name={q.id}
                        value={option}
                        checked={isSelected}
                        onChange={(e) => handleRadioChange(q.id, e.target.value)}
                        className="w-5 h-5"
                        style={{ accentColor: isRating ? getRatingColor(option) : '#F4B41A' }}
                      />
                      <span style={{ color: '#5C3D2E', fontWeight: isSelected ? 600 : 400 }}>
                        {option}
                      </span>
                      {isRating && isSelected && (
                        <Star size={18} style={{ color: getRatingColor(option) }} fill={getRatingColor(option)} className="ml-auto" />
                      )}
                    </motion.label>
                  );
                })}
              </div>
            )}

            {q.type === "checkbox" && q.options && (
              <div className="space-y-3 ml-11">
                {q.options.map((option) => {
                  const isChecked = ((responses[q.id] as string[]) || []).includes(option);
                  return (
                    <motion.label
                      key={option}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex items-center gap-3 p-4 rounded-lg cursor-pointer transition-all"
                      style={{
                        backgroundColor: isChecked ? '#F4B41A15' : '#FFF8E7',
                        border: isChecked ? '2px solid #F4B41A' : '2px solid transparent',
                      }}
                    >
                      <input
                        type="checkbox"
                        value={option}
                        checked={isChecked}
                        onChange={(e) => handleCheckboxChange(q.id, e.target.value)}
                        className="w-5 h-5"
                        style={{ accentColor: '#F4B41A' }}
                      />
                      <span style={{ color: '#5C3D2E', fontWeight: isChecked ? 600 : 400 }}>
                        {option}
                      </span>
                    </motion.label>
                  );
                })}
              </div>
            )}

            {q.type === "text" && (
              <div className="ml-11">
                <textarea
                  value={(responses[q.id] as string) || ""}
                  onChange={(e) => handleTextChange(q.id, e.target.value)}
                  rows={5}
                  className="w-full p-4 rounded-lg border-2 focus:outline-none transition-all"
                  placeholder="Share your thoughts with us..."
                  style={{
                    color: '#5C3D2E',
                    backgroundColor: '#FFF8E7',
                    borderColor: responses[q.id] ? '#F4B41A' : '#E5E7EB',
                  }}
                />
              </div>
            )}
          </motion.div>
        ))}

        <div>
          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-4 rounded-xl text-white shadow-lg"
            style={{ backgroundColor: '#F4B41A' }}
          >
            <span className="flex items-center justify-center gap-2">
              Submit Survey
              <CheckCircle2 size={20} />
            </span>
          </motion.button>
        </div>
      </form>

      <div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 p-5 rounded-xl shadow-sm"
          style={{ backgroundColor: 'white', borderLeft: '4px solid #F4B41A' }}
        >
          <p className="text-sm" style={{ color: '#5C3D2E' }}>
            <strong style={{ color: '#F4B41A' }}>Note:</strong> Backend connection required to store survey responses. Connect Supabase in the Make settings to enable data persistence.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
