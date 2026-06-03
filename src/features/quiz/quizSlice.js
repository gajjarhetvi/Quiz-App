import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    status: 'ready',
    current: 0,
    answers: {},
};

const quizSlice = createSlice({
    name: 'quiz',
    initialState,
    reducers: {
        startQuiz(state) {
            state.status = 'active';
            state.current = 0;
            state.answers = {};
        },

        selectAnswer(state, action) {
            const { questionId, optionIndex } = action.payload;
            state.answers[questionId] = optionIndex;
        },

        nextQuestion(state) {
            state.current += 1;
        },

        prevQuestion(state) {
            if(state.current > 0) state.current -= 1;
        },

        finishQuiz(state) {
            state.status = 'finished';
        },

        restart(state) {
            state.status = 'ready';
            state.current = 0;
            state.answers = {};
        },
    },
});

export const { startQuiz, selectAnswer, nextQuestion, prevQuestion, finishQuiz, restart } = quizSlice.actions;
export default quizSlice.reducer;