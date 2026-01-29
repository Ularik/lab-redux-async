import { Box } from "@mui/material";
import { Button } from "@mui/material";
import TextField from "@mui/material/TextField";
import Grid from "@mui/material/Grid";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { createTask } from "../TaskList/TaskSlice";

const TaskForm = () => {
  const dispatch = useDispatch();
  const [taskText, setTaskText] = useState("");

  const changeTaskText = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTaskText(e.target.value);
  };

  const sendTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (taskText.trim() === "") {
      setTaskText("");
      return;
    }
    const task: TaskMutation = { status: false, text: taskText };
    dispatch(createTask(task));
    setTaskText("");
  };

  return (
    <Box component={"form"} onSubmit={sendTask}>
      <Grid container spacing={4} alignItems={"center"}>
        <Grid size={10}>
          <TextField
            value={taskText}
            onChange={changeTaskText}
            required
            id="standard-basic"
            label="Task"
            sx={{ margin: "10px" }}
            fullWidth
            variant="standard"
            slotProps={{
              input: {
                style: { fontSize: 22 },
              },
            }}
          />
        </Grid>
        <Grid size={2} display="flex" justifyContent="end">
          <Button type="submit" variant="contained">
            Добавить
          </Button>
        </Grid>
      </Grid>
    </Box>
  );
};

export default TaskForm;
