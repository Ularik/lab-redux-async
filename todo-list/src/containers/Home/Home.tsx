import Header from "../../components/Header/Header";
import TaskList from "../../components/TaskList/TaskList";
import TaskForm from "../../components/TaskForm/TaskForm";
import { Container } from "@mui/material";
import { Box } from "@mui/material";

const Home = () => {
    return (
      <>
        <Header />
        <Container maxWidth="lg">
            <Box sx={{paddingInline: "24px"}}>
                <TaskForm/>
                <TaskList />
            </Box>
        </Container>
      </>
    );
};

export default Home;