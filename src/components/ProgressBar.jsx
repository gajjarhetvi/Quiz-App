import { useSelector } from 'react-redux';
import { selectCurrent, selectTotal } from '../features/quiz/selectors';

export default function ProgressBar() {
  const current = useSelector(selectCurrent);
  const total = useSelector(selectTotal);
  const percent = ((current) / total) * 100;

  return (
    <div className="mb-4">
      <div className="flex justify-between text-sm text-sky-600 mb-1">
        <span>Question {current + 1} of {total}</span>
      </div>
      <div className="h-2 bg-sky-100 rounded-full overflow-hidden">
        <div className="h-full bg-sky-500" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}