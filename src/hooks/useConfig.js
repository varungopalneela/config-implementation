import { useEffect, useState } from 'react';
import getConfig from '../api/getConfig';
import { loading } from '../helper/loading';



function useConfig(id){
    let [configData,setConfigData] = useState({});
    let [loadings,setLoadings] = useState(loading.isLoading)
    let {get} = getConfig(setLoadings);
    //setLoadings(loading.isLoaded);

    useEffect(()=>{
        let fetchConfigData = async() =>{
            let result = await get(id);
            setConfigData(result)
        }

        fetchConfigData();
    },[])
    return {loadings,configData}; 

}

export default useConfig;