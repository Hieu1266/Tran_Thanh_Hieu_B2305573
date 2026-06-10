"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

interface Question {
  id: number;
  cauhoi: string;
  dapan1: string;
  dapan2: string;
  dapan3: string;
  dapan4: string;
}

export default function Dethi() {
  const [cauhoi, setCauHoi] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [result, setResult] = useState<string>("");

  useEffect(() => {
    loadQuestions();
}, []);

  const loadQuestions = async () => {
    try {
      const response = await fetch(
        "http://localhost:8000/api/dethi"
      );

      const data = await response.json();

      if (data.success) {
        setCauHoi(data.BoDe);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const submitAnswer = async (
    questionId: number
  ) => {
    const answer = answers[questionId];

    if (!answer) {
      alert("Vui lòng chọn đáp án");
      return;
    }


    
    try {
      const response = await fetch(
        "http://localhost:8000/api/dethi",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            question_id: questionId,
            answer: answer,
          }),
        }
      );

      const data = await response.json();

      if (data.correct) {
        setResult(
          `Câu ${questionId}: Chính xác`
        );
      } else {
        setResult(
          `Câu ${questionId}: Sai. Đáp án đúng là ${data.correct_answer}`
        );
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="space-y-6 p-6">
      {cauhoi.map((q) => (
        <div
          key={q.id}
          className="border rounded-lg p-4"
        >
          <h2 className="font-bold mb-4">
            {q.cauhoi}
          </h2>

          <RadioGroup
            value={answers[q.id] || ""}
            onValueChange={(value) =>
              setAnswers((prev) => ({
                ...prev,
                [q.id]: value,
              }))
            }
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem
                value={q.dapan1}
                id={`${q.id}-1`}
              />
              <Label htmlFor={`${q.id}-1`}>
                {q.dapan1}
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <RadioGroupItem
                value={q.dapan2}
                id={`${q.id}-2`}
              />
              <Label htmlFor={`${q.id}-2`}>
                {q.dapan2}
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <RadioGroupItem
                value={q.dapan3}
                id={`${q.id}-3`}
              />
              <Label htmlFor={`${q.id}-3`}>
                {q.dapan3}
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <RadioGroupItem
                value={q.dapan4}
                id={`${q.id}-4`}
              />
              <Label htmlFor={`${q.id}-4`}>
                {q.dapan4}
              </Label>
            </div>
          </RadioGroup>

          <Button
            className="mt-4"
            onClick={() =>
              submitAnswer(q.id)
            }
          >
            Nộp đáp án
          </Button>
        </div>
      ))}

      {result && (
        <div className="border rounded p-4 bg-gray-100">
          {result}
        </div>
      )}
    </div>
  );
}