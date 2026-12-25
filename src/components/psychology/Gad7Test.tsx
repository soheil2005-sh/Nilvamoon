"use client";

import { GAD7_CONTENT } from "@/data/psychology-tests/gad-7";
import { scoreGad7 } from "@/lib/gad7";
import QuestionnaireRunner from "./QuestionnaireRunner";
import ScreeningResult from "./ScreeningResult";

export default function Gad7Test() {
  return (
    <QuestionnaireRunner
      testKey="gad7"
      questions={GAD7_CONTENT.questions}
      options={GAD7_CONTENT.options}
      score={scoreGad7}
      incompleteMessage={GAD7_CONTENT.incompleteMessage}
      scoreErrorMessage={GAD7_CONTENT.scoreErrorMessage}
      renderResult={({ result, restart }) => (
        <ScreeningResult
          content={GAD7_CONTENT}
          score={result.score}
          band={result.band}
          impact={result.impact}
          onRestart={restart}
        />
      )}
    />
  );
}
