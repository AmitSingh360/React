import { Link } from "react-router-dom";

function Navbar(){
    const navbarList = [
        {
            text:'Add Employee',
            link:'/add-emp'
        },
         {
            text:'List of Employee',
            link:'/emp-list'
        },
         {
            text:'Add User',
            link:'/add-user'
        },
         {
            text:'List of Users',
            link:'/users-list'
        },
    ]
    return(
        <nav style={{width:'100%',background:'#2874f0'}}>
          <ul style={{width:"80%",margin:'auto',padding:".5rem",display:"flex",gap:'2rem'}}>
            {
                navbarList.map((navItem)=>(
                    <Link to={navItem.link} style={{color:'white',textDecoration:'none'}}>{navItem.text}</Link>
                ))
            }
          </ul>
        </nav>
    )
}
export default Navbar;

