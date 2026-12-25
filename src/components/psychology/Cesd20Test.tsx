"use client";

import { CESD_CONTENT } from "@/data/psychology-tests/cesd-20";
import { scoreCesd20 } from "@/lib/cesd20";
import QuestionnaireRunner from "./QuestionnaireRunner";
import ScreeningResult from "./ScreeningResult";

export default function Cesd20Test() {
  return (
    <QuestionnaireRunner
      testKey="cesd20"
      questions={CESD_CONTENT.questions}
      options={CESD_CONTENT.options}
      score={scoreCesd20}
      incompleteMessage={CESD_CONTENT.incompleteMessage}
      scoreErrorMessage={CESD_CONTENT.scoreErrorMessage}
      renderResult={({ result, restart }) => (
        <ScreeningResult
          content={CESD_CONTENT}
          score={result.score}
          band={result.band}
          onRestart={restart}
        />
      )}
    />
  );
}
