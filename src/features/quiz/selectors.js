import { QUESTIONS } from '../../data/questions';

export const selectStatus = (state) => state.quiz.status;
export const selectCurrent = (state) => state.quiz.current;
export const selectAnswers = (state) => state.quiz.answers;

export const selectCurrentQuestion = (state) => QUESTIONS[state.quiz.current];

export const selectTotal = () =>    QUESTIONS.length;

export const selectScore = (state) => {
    const answers = state.quiz.answers;
    let correct = 0;

    for(const q of QUESTIONS) {
        if(answers[q.id] === q.correctIndex) {
            correct += 1;
        }
    }

    return{
        correct,
        total: QUESTIONS.length,
        percentage: Math.round((correct / QUESTIONS.length) * 100),
    };
};

export const selectIsCurrentAnswered = (state) => {
    const q = QUESTIONS[state.quiz.current];
    return q ? state.quiz.answers[q.id] !== undefined : false;
};