import getUserData from '../api/getUserData';
import {loading} from '../helper/loading'
import { useEffect, useState } from 'react';

function useUserData(){
    const [userData,setUserData] = useState([])
    const [loader,setLoader]=useState(loading.isLoading);
    const {getter} = getUserData(setLoader);
    //setLoadings(loading.isLoaded);
    useEffect(()=>{
        const fetch = async() => {
            let result = await getter();
            setUserData(result)
        }
        fetch();
    },[])

    return {loader,userData};
}

export default useUserData;