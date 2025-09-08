import { use, useState } from "react";
import App from "../App";

function UserForm({ getUserInfo }) {
  const initialState = {
    name: "",
    email: "",
    gender: "",
    age: ""
  };

  const [userInfo, setUserInfo] = useState(initialState);
  //const [showPopup, setShowPopup] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setUserInfo({
      ...userInfo,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Api call to save record in database
    getUserInfo(userInfo);
    setShowPopup(true); // show popup after submit
    setUserInfo(initialState); // if you want to reset form
  };

  // const closePopup = () => {
  //   setShowPopup(false);
  // };

  return (
    <>
      <form className="btnsubmit" onSubmit={handleSubmit}>
        <div>
          <label>User name</label>
          <input
            type="text"
            name="name"
            value={userInfo.name}
            placeholder="Enter username"
            required
            onChange={handleChange}
          />
        </div>
        <div>
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={userInfo.email}
            placeholder="Enter email"
            required
            onChange={handleChange}
          />
        </div>
        <div>
          <label>Gender</label>
          <input
            type="text"
            name="gender"
            value={userInfo.gender}
            placeholder="Enter gender"
            required
            onChange={handleChange}
          />
        </div>
        <div>
          <label>Age</label>
          <input
            type="number"
            name="age"
            value={userInfo.age}
            placeholder="Enter age"
            required
            onChange={handleChange}
          />
        </div>
        <input type="submit" value="Submit" />
      </form>

      {/* Popup Modal */}
      {/* {showPopup && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}
        >
          <div
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "10px",
              minWidth: "300px",
              textAlign: "center"
            }}
          >
            <h2>User Information</h2>
            <p><b>Name:</b> {userInfo.name}</p>
            <p><b>Email:</b> {userInfo.email}</p>
            <p><b>Gender:</b> {userInfo.gender}</p>
            <p><b>Age:</b> {userInfo.age}</p>
            <button onClick={closePopup}>Close</button>
          </div>
        </div>
      )} */}
    </>
  );
}

function errorhandling(error,UserForm){
  Response.status(error.status || 500).send("Try after some time")
}
export default UserForm;
