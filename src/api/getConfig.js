import {configData} from '../helper/config.js'
import {loading} from '../helper/loading'

function getConfig(setLoadings){
    //api call to get configdata
    

    let get = async(id) => {
        await new Promise(resolve=>setTimeout(resolve,2000))
        console.log("running")
        setLoadings(loading.isLoaded)
        if(id > configData.length || id <= 0) return {};
        return configData[id-1];
    }    
    return {get}

}

export default getConfig;