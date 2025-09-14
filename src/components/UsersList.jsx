import axios from "axios";
import { useEffect, useState } from "react";

function UsersList(){
    const [users, setUsers]=useState([]);

    const getUsers = async()=>{
        try {
            const response = await axios.get(`http://localhost:5021/api/Employee`);
            const data = response.data;
            setUsers(data);
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(()=>{
        getUsers();
    },[]);
  return(
    <>
        <table>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Salary</th>
                </tr>
            </thead>
            <tbody>
                {
                    users.map((user)=>(
                        <tr>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.salary}</td>
                        </tr>
                    ))
                }
            </tbody>
        </table>
    </>
  )
}
export default UsersList;