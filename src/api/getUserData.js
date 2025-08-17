import {userData} from '../helper/userInfo.js'
import { loading } from '../helper/loading.js';

function getUserData(setLoader){
    //api call to get userData
    
    let getter = async() =>{
    await new Promise(resolve=>setTimeout(resolve,2000))
    setLoader(loading.isLoaded)
    return userData.length ? userData : [];
    }

    return {getter}
}

export default getUserData;