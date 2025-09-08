import { useState } from 'react'
import './App.css'
import UserForm from './components/Form'
import UserDetails from './components/UserDetails';
import LoginForm from './components/LoginForm';

function App() {
  const [userList, setUserList] = useState([]);

  const getUserInfo = (userInfo) => {
    setUserList([...userList, userInfo]);
  }

  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', width: "80%", margin: 'auto' }}>
      <UserForm getUserInfo={getUserInfo} />
      <UserDetails userList={userList} />
    </div>
  )
  // return(
  //   <LoginForm/>
  // )
}

export default App
