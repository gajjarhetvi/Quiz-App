import { useSelector } from 'react-redux';
import { selectStatus } from './features/quiz/selectors';
import StartScreen from './components/StartScreen';
import ProgressBar from './components/ProgressBar';
import Question from './components/Question';
import Result from './components/Result';
import './App.css'

function App() {
  const status = useSelector(selectStatus);

  return (
    <div className="min-h-screen bg-sky-50 py-10 px-4">
      <div className="max-w-lg mx-auto">
        <h1 className="text-2xl font-bold text-sky-700 mb-4">Quiz App</h1>

        {status === 'ready' && <StartScreen />}
        {status === 'active' && (
          <>
            <ProgressBar />
            <Question />
          </>
        )}
        {status === 'finished' && <Result />}
      </div>
    </div>
  )
}

export default App
