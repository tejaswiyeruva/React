import { useEffect, useState } from "react";
import api from "./axiosInstance";

function UserList() {

    //https://jsonplaceholder.typicode.com/users

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get("/users") // baseurl + /users
        .then((response) => {
            setUsers(response.data);
            setLoading(false);
        }).catch((error) => {
            console.log ("Error message :", error);
            setLoading(false);
        })
    }, []);

    console.log("UserList rendered", users);

    if(loading){
        return <p>Loading....</p>
    }

  return (
    <div style={{ textAlign: "left", marginLeft: "20px" }}>
      <h2>User List</h2>
      <ul>
        {users.map((user) => (<li key={user.id}>
                <strong> {user.name} </strong>
        </li>))}
      </ul>
    </div>
  );
}
export default UserList;