import React from "react";

type Question = {
  id: string;
  question: string;
  answer: string;
};

type Props = {
  questions: Question[];
};

const FAQ: React.FC<Props> = ({ questions }) => {
  return (
    <div className="faq-section">
      <h1 className="text-3xl font-bold text-center">
        Frequently Asked Questions
      </h1>
      <div className="mt-12">
        <dl className="space-y-8">
          {questions?.map((q) => (
            <div key={q.id} className="faq-item">
              <dt className="text-lg font-medium text-gray-900">{q.question}</dt>
              <dd className="mt-2 text-base text-gray-500">{q.answer}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
};

export default FAQ;