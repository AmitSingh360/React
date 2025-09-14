import axios from "axios";
import { useState } from "react";

function EmployeeForm() {
    const initialState = {
        name: "",
        email: "",
        salary: ""
    };
    const [emplInfo, setEmplInfo] = useState(initialState)

    const handleChange = (event) => {
        const { name, value } = event.target;
        setEmplInfo({
            ...emplInfo,
            [name]: value
        });
    }

    const addUser = async () => {
        try {
            const url = `http://localhost:5021/api/Employee`;
             const data = {
                ...emplInfo,
                salary:Number(emplInfo.salary)
            }
            await axios.post(url, data, {
                headers: {
                    "Content-Type": "application/json"
                }
            });
            setEmplInfo(initialState);
        } catch (error) {
            console.log(error)
        }
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        addUser();
    }
    return (
        <>
            <form style={{ textAlign: "center", width: "80%", margin: "auto" }} onSubmit={handleSubmit}>
                <div>
                    <label>User Name</label>
                    <input name="name" type="text" value={emplInfo.name} required placeholder="Enter employe name"
                        onChange={handleChange}
                    />
                </div>
                <br />
                <div>
                    <label>Email</label>
                    <input name="email" type="email" value={emplInfo.email} required placeholder="Enter employe email"
                        onChange={handleChange}
                    />
                </div>
                <br />
                <div>
                    <label>Salary</label>
                    <input name="salary" type="number" value={emplInfo.salary} required placeholder="Enter Salary"
                        onChange={handleChange}
                    />
                </div>
                <br />
                <div>
                    <input type="submit" value={'Submit'} />
                </div>
            </form>
        </>
    )
}
export default EmployeeForm;