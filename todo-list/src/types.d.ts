interface Task {
    id: string;
    status: boolean;
    text: String;
}

interface TaskMutation {
  status: boolean;
  text: String;
}

interface TasksAPI {
  [id: string]: TaskMutation;
}