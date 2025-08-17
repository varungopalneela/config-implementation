import UserEduDetails from './UserEduDetails.js'

function User({objs,configData}){
    console.log(objs,configData)
    return objs.length && objs.map(obj=><div key={obj.id}>
        <h2>user Id: {obj.id}</h2>
        <h2>username: {obj.username}</h2>
        <h2>age: {obj.age}</h2>
        {configData.displayEducationDetails && <UserEduDetails ob={obj.educationDetails}/>}
        <hr></hr>

    </div>)
}

export default User;