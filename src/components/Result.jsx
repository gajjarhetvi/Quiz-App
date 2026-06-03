import { useSelector, useDispatch } from 'react-redux';
import { selectScore, selectAnswers } from '../features/quiz/selectors';
import { restart } from '../features/quiz/quizSlice';
import { QUESTIONS } from '../data/questions';

export default function Result() {
    const dispatch = useDispatch();
    const score = useSelector(selectScore);
    const answers = useSelector(selectAnswers);

    return (
    <div className="bg-white border border-sky-200 rounded-xl p-6">
      <h2 className="text-xl font-bold text-sky-700 text-center">
        You scored {score.correct} / {score.total} ({score.percentage}%)
      </h2>

      <div className="mt-6 space-y-4">
        {QUESTIONS.map((q) => {
          const picked = answers[q.id];
          const isCorrect = picked === q.correctIndex;
          return (
            <div key={q.id} className="border-b border-sky-100 pb-3">
              <p className="font-medium">{q.question}</p>
              <p className={"text-sm mt-1 " + (isCorrect ? 'text-green-600' : 'text-red-500')}>
                Your answer: {picked !== undefined ? q.options[picked] : '—'}
                {isCorrect ? ' ✓' : ` — correct: ${q.options[q.correctIndex]}`}
              </p>
            </div>
          );
        })}
      </div>

      <button onClick={() => dispatch(restart())}
              className="mt-6 w-full bg-sky-600 text-white py-2 rounded-lg">
        Try again 
      </button>
    </div>
  );
}