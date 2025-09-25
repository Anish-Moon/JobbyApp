import { Route,Routes } from "react-router-dom";
import Home from "./components/Home";
import Login from "./components/login";
import Jobs from "./components/jobs";
import NotFound from "./components/notfound";
import JobsItemsDetails from "./components/jobsItemsDetails";
import ProtectedRoute from "./components/protectedRoure";

const App =()=>{
  return (
    <Routes>

      <Route path="/" element={<ProtectedRoute Component = {Home}/>}></Route>

      <Route path="/login" element = {<Login/>}></Route>

      <Route path="/jobs" element = {<ProtectedRoute Component={Jobs}/>}></Route>

      <Route path="/jobs/:id" element = {<ProtectedRoute Component={JobsItemsDetails}/>}></Route>

      <Route path="/*" element={<NotFound/>}></Route>

    </Routes>
  )
}

export default App;