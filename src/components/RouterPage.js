import {Route,Routes } from "react-router-dom";
import Home from "./Home";
import UserInfo from "./UserInfo";

function RouterPage()
{
    return <Routes>
        <Route path='/' element={<Home/>}> </Route>
        <Route path='/userinfo' element={<UserInfo/>}> </Route>
    </Routes>

    
}

export default RouterPage;