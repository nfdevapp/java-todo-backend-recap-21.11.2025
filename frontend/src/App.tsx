import {Route, Routes} from "react-router-dom";
import Layout from "./components/Layout.tsx";
import HomePage from "./pages/HomePage.tsx";
import TodoPage from "./pages/TodoPage.tsx";
import DoingPage from "./pages/DoingPage.tsx";
import EditPage from "./pages/EditPage.tsx";
import DonePage from "./pages/DonePage.tsx";
import DetailsPage from "./pages/DetailsPage.tsx";

function App() {

  return (
      <Layout>
          <Routes>
              <Route path="/" element={<HomePage/>}/>
              <Route path="/todo" element={<TodoPage/>}/>
              <Route path="/doing" element={<DoingPage/>}/>
              <Route path="/done" element={<DonePage/>}/>
              <Route path="/edit/:id" element={<EditPage/>}/>
              <Route path="/detail/:id" element={<DetailsPage/>}/>
          </Routes>
      </Layout>
  )
}

export default App