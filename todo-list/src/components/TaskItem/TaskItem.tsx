import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Checkbox from "@mui/material/Checkbox";
import { Button } from "@mui/material";
import { Box, Typography } from "@mui/material";
import { useDispatch } from "react-redux";
import { changeTask, deleteTask } from "../TaskList/TaskSlice";


interface Props {
    task: Task;
}

const TaskItem: React.FC<Props> = ({ task }) => {
  const dispatch = useDispatch();

  const changeStatus = () => {
    const newTask = {...task, status: !task.status};
    dispatch(changeTask(newTask));
  };

  return (
    <Card
      sx={{
        minWidth: 275,
      }}
    >
      <CardContent>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography
            gutterBottom
            sx={{ color: "text.secondary", fontSize: 14 }}
          >
            {task.status ? "Выполнено" : "Невыполненно"}
          </Typography>
          <CardActions>
            <Button
              onClick={() => dispatch(deleteTask(task.id))}
              size="small"
              sx={{ fontWeight: 600 }}
            >
              X
            </Button>

            <Checkbox checked={task.status} onClick={changeStatus} />
          </CardActions>
        </Box>

        <Typography variant="h6" component="div">
          {task.text}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default TaskItem;
