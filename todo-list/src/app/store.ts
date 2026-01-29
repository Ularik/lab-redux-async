import { configureStore } from "@reduxjs/toolkit";
import { tasksReducer } from "../components/TaskList/TaskSlice";

export const store = configureStore({
  reducer: {
    tasks: tasksReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;
