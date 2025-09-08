function UserDetails({userList}){
    console.log("data received in second child : ",userList)
    return(
        <>
         <table className="UserInfo">
            <thead>
                <tr>
                    <th>User name</th>
                    <th>Email</th>
                    <th>Gender</th>
                    <th>Age</th>
                </tr>
            </thead>
            <tbody>
                {
                    userList.map((user)=>(
                        <tr>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.gender}</td>
                            <td>{user.age}</td>
                        </tr>
                    ))
                }
            </tbody>
         </table>
        </>
    )
}
export default UserDetails;