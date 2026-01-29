import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Checkbox from "@mui/material/Checkbox";
import { Button } from "@mui/material";
import { Box, Typography } from "@mui/material";


interface Props {
    task: Task;
}

const TaskItem: React.FC<Props> = ({ task }) => {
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
            <Button size="small" sx={{ fontWeight: 600 }}>
              X
            </Button>
            
            {task.status ? (
              <Checkbox defaultChecked />
            ) : (
              <Checkbox />
            )}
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
