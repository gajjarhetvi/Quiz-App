import { useDispatch } from 'react-redux';
import { startQuiz } from '../features/quiz/quizSlice';
import { QUESTIONS } from '../data/questions';

export default function StartScreen() {
  const dispatch = useDispatch();
  return (
    <div className="bg-white border border-sky-200 rounded-xl p-8 text-center">
      <h2 className="text-xl font-bold text-sky-700">React Basics Quiz </h2>
      <p className="text-sky-500 mt-2">{QUESTIONS.length} questions · pick the best answer</p>
      <button onClick={() => dispatch(startQuiz())}
              className="mt-4 bg-sky-600 text-white px-6 py-2 rounded-lg">
        Start 
      </button>
    </div>
  );
}