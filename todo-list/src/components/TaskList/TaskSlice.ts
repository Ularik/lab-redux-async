import {
  createAsyncThunk,
  createSlice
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


export const changeTask = createAsyncThunk<void, Task>("task/changeTask", async (taskData, thunkApi) => {
    const data = { status: taskData.status, text: taskData.text}
    await axiosApi.put(`/tasks/${taskData.id}.json`, data);
    thunkApi.dispatch(fetchTasks());
});


export const deleteTask = createAsyncThunk<void, number>('task/deleteTask', async (taskId, thunkApi) => {
    await axiosApi.delete(`/tasks/${taskId}.json`);
    thunkApi.dispatch(fetchTasks());
})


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
      state.loading= true;
    });
    builder.addCase(fetchTasks.fulfilled, (state, action) => {
      state.tasks = action.payload;
      state.loading = false;
    });
    builder.addCase(fetchTasks.rejected, (state) => {
      state.loading = false;
      state.error = true
    });

    builder.addCase(createTask.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(createTask.fulfilled, (state) => {
      state.loading = false;
    });
    builder.addCase(createTask.rejected, (state) => {
      state.loading = false;
    });

    builder.addCase(changeTask.pending, (state) => {
    });

    builder.addCase(changeTask.fulfilled, (state) => {
    });
    builder.addCase(changeTask.rejected, (state) => {
      state.error = true;
    });
    builder.addCase(deleteTask.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(deleteTask.fulfilled, (state) => {
      state.loading = false;
    });
    builder.addCase(deleteTask.rejected, (state) => {
      state.loading = false
    });
  },
});



export const tasksReducer = taskListSlice.reducer;
export const { clearTasks } = taskListSlice.actions;
