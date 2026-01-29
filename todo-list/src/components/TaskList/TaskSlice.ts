import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import axiosApi from "../../axiosApi";
import { type RootState } from "../../app/store";

interface TaskListState {
  tasks: Task[];
  loading: boolean;
  error: boolean;
}

const initialState: TaskListState = {
  tasks: [],
  loading: false,
  error: false,
};

export const fetchTasks = createAsyncThunk("tasks/fetchTasksData", async () => {
  const response = await axiosApi.get<TasksAPI | null>("/tasks.json");

  if (response.data) {
    return Object.keys(response.data).map((key) => ({
      ...response.data![key],
      id: key,
    }));
  }

  return [];
});

export const createTask = createAsyncThunk<
  void,
  TaskMutation,
  { state: RootState }
>("task/createTaskData", async (taskData, thunkApi) => {
  await axiosApi.post<TasksAPI | null>("/tasks.json", taskData);
  thunkApi.dispatch(fetchTasks());
});

export const taskListSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    clearTasks: (state) => {
      state.tasks = [];
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchTasks.pending, (state) => {
      state.loading = true;
      state.error = false;
    });
    builder.addCase(
      fetchTasks.fulfilled,
      (state, action: PayloadAction<Task[]>) => {
        state.loading = false;
        state.tasks = action.payload;
      },
    );
    builder.addCase(fetchTasks.rejected, (state) => {
      state.loading = false;
      state.error = true;
    });
    // createTask
    builder.addCase(createTask.pending, (state) => {
      state.loading = true;
      state.error = false;
    });
    builder.addCase(createTask.fulfilled, (state) => {
      state.loading = true;
      state.error = false;
    });
    builder.addCase(createTask.rejected, (state) => {
      state.loading = false;
      state.error = true;
    });
  },
});

export const tasksReducer = taskListSlice.reducer;
export const { clearTasks } = taskListSlice.actions;
