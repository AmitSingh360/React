import { useState } from 'react'
import './App.css'
import UserForm from './components/Form'
import UserDetails from './components/UserDetails';
import LoginForm from './components/LoginForm';
import UsersList from './components/UsersList';
import EmployeeForm from './components/EmployeeForm';
import Navbar from './components/common/Navbar';
import { Route, Routes } from 'react-router-dom';
import Home from './components/Home';

function App() {
  const [userList, setUserList] = useState([]);

  const getUserInfo = (userInfo) => {
    setUserList([...userList, userInfo]);
  }

  return (
  <>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/add-emp' element={<EmployeeForm/>}/>
      <Route path='/emp-list' element={<UsersList/>}/>
      <Route path='/add-user' element={<UserForm/>}/>
    </Routes>
  </>)
}

export default App
