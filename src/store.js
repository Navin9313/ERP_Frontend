import { configureStore } from '@reduxjs/toolkit';
import AppReducer from './slice';

export const store = configureStore({
    reducer:{
        task:AppReducer
    }
})