import { useSelector, useDispatch } from 'react-redux';
import {
  selectCurrentQuestion, selectAnswers, selectCurrent,
  selectTotal, selectIsCurrentAnswered,
} from '../features/quiz/selectors';
import { selectAnswer, nextQuestion, prevQuestion, finishQuiz } from '../features/quiz/quizSlice';

export default function Question() {
    const dispatch = useDispatch();
    const question = useSelector(selectCurrentQuestion);
    const answers = useSelector(selectCurrent);
    const current = useSelector(selectCurrent);
    const total = useSelector(selectTotal);
    const answered = useSelector(selectIsCurrentAnswered);

    const picked = answers[question.id];
    const isLast = current === total - 1;    

    return (
    <div className="bg-white border border-sky-200 rounded-xl p-6">
      <h2 className="font-bold text-sky-800 mb-4">{question.question}</h2>

      <div className="space-y-2">
        {question.options.map((opt, index) => (
          <button
            key={index}
            onClick={() => dispatch(selectAnswer({ questionId: question.id, optionIndex: index }))}
            className={"w-full text-left px-4 py-2 rounded-lg border " +
              (picked === index
                ? 'bg-sky-600 text-white border-sky-600'
                : 'bg-white border-sky-200 hover:bg-sky-50')}
          >
            {opt}
          </button>
        ))}
      </div>

      <div className="flex justify-between mt-6">
        <button onClick={() => dispatch(prevQuestion())}
                disabled={current === 0}
                className="px-4 py-2 rounded-lg text-sky-600 disabled:opacity-40">
          Back 
        </button>

        {isLast ? (
          <button onClick={() => dispatch(finishQuiz())}
                  disabled={!answered}
                  className="px-4 py-2 rounded-lg bg-sky-600 text-white disabled:opacity-40">
            Finish 
          </button>
        ) : (
          <button onClick={() => dispatch(nextQuestion())}
                  disabled={!answered}
                  className="px-4 py-2 rounded-lg bg-sky-600 text-white disabled:opacity-40">
            Next 
          </button>
        )}
      </div>
    </div>
  );
}