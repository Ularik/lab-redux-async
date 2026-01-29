import { Box, Typography } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { type RootState } from "../../app/store";
import { fetchTasks } from "./TaskSlice";
import { useEffect } from "react";
import TaskItem from "../TaskItem/TaskItem";


const TaskList = () => {
  const dispatch = useDispatch();
  const counterLoading = useSelector((state: RootState) => state.tasks.loading);
  const taskList = useSelector((state: RootState) => state.tasks.tasks);

  useEffect(() => {
    void dispatch(fetchTasks());
  }, [dispatch])

    return (
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          alignItems: "center",
          paddingBlock: "10px",
        }}
      >
        {counterLoading ? 'Loading...' : (
          taskList.map((task, index) => (
            <TaskItem key={index} task={task}/>
          ))
      )
        }
        
      </Box>
    ); 
};

export default TaskList;