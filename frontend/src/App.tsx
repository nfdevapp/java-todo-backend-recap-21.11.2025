// import {Route, Routes} from "react-router-dom";
// import Layout from "./components/Layout.tsx";
// import HomePage from "./pages/HomePage.tsx";
// import TodoPage from "./pages/TodoPage.tsx";
// import DoingPage from "./pages/DoingPage.tsx";
// import EditPage from "./pages/EditPage.tsx";
// import DonePage from "./pages/DonePage.tsx";
// import DetailsPage from "./pages/DetailsPage.tsx";
import type {Todo} from "./models/Todo.tsx";
import TodoCard from "./components/TodoCard.tsx";
import {useEffect, useState} from "react";
import axios from "axios";


function App() {
    const[todos, setTodos] = useState<Todo[]>();

    useEffect(() => {
        axios.get("/api/todo")
            .then(response => {
                setTodos(response.data);
            })
    })

    if(!todos){
        return "Lade..."
    }

    //locale Daten zum testen erstmal ohne backend
    //  const todos: Todo[] = [
    //      {
    //          "id": "123",
    //          "description": "kochen",
    //          "status": "OPEN",
    //      },
    //      {
    //          "id": "1234",
    //          "description": "putzen",
    //          "status": "OPEN",
    //      }]


  return (
      <>
        <h1>TODOs</h1>
          {
              todos.map(todo => <TodoCard todo = {todo}
              key={todo.id}/>)
          }
      </>
      // <Layout>
      //     <Routes>
      //         <Route path="/" element={<HomePage/>}/>
      //         <Route path="/todo" element={<TodoPage/>}/>
      //         <Route path="/doing" element={<DoingPage/>}/>
      //         <Route path="/done" element={<DonePage/>}/>
      //         <Route path="/edit/:id" element={<EditPage/>}/>
      //         <Route path="/detail/:id" element={<DetailsPage/>}/>
      //     </Routes>
      // </Layout>
  )
}

export default App