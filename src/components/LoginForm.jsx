import {useState} from 'react';

 function LoginForm(){
    const [username,setUsername]=useState('')
    const [passward,setPassward]=useState('')

    let isEmpty=(val)=>{
        if(val==null || val==''){
            return true;
        }
        else{
            return false;
        }
    }
    let validate=(e)=>{
        e.preventDefault()
        if(!isEmpty(username) && !isEmpty(passward)){
         alert(JSON.stringify({
            username: username,
            passward: passward
         }))
        }
        else{
            alert('Please Enter username/password');
        }
    }
     return (
      <div style={{ textAlign: "center", padding: "5px" }}>
         <form name="loginForm">
            <label for="username">Username: </label>
               <input id="username" name="username" type="text"
               value={username}
               onChange={(e) => setUsername(e.target.value)} />
            <br />
            <label for="password">Password: </label>
               <input id="password" name="password" type="password"
               value={passward}
               onChange={(e) => setPassward(e.target.value)} />
            <br />
            <button type="submit" onClick={(e) => validate(e)}>Submit</button>
         </form>
      </div>
   )
}

export default LoginForm;