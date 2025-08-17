import { useSearchParams } from "react-router-dom";
import User from "./User";
import useConfig from "../hooks/useConfig.js";
import useUserData from "../hooks/useUserData";
import { loading } from "../helper/loading";
import LoadingPage from "./LoadingPage";

function UserInfo(){
    const [queryParameterObj] = useSearchParams(1);
    const id = queryParameterObj.get('id')
    let {loadings,configData} = useConfig(id)
    let {loader,userData}=useUserData()
    

    return <>
    {(loadings === loading.isLoaded && loader === loading.isLoaded) ? <>
    <h1 style={{textAlign:'center'}}>User Details {configData.displayEducationDetails ? "with Education info" : "without Education info"} </h1>
    <User objs={userData} configData={configData}></User></>
        :
    <LoadingPage></LoadingPage>
    }

    </>
}
export default UserInfo;