    import { useState }from 'react';
    import './LoginPage.css'


    function LoginPage({ onLogin, userType}: { onLogin: () => void; userType: "student" | "admin"}) {
        const [username,setUsername] = useState('')
        const [email,setEmail] = useState('')
        const [password,setPassword] = useState('')
        const [error,setError] = useState('')
        const [rgNumber, setRgNumber] = useState('')

        
        const validateForm = () => {
            if((userType === "student" && username.trim() === '') ||
        (userType === "admin" && rgNumber.trim() === '') ||
           email.trim() === '' || password.trim() === '' )
           {
                        setError('Please fill in all fields')
                    
                        return false
                    }
                    else {
                        setError('')
                        return true
                    }
                    
        }
        return (


            <div className={`login-container ${userType}`}>
                <h1>{userType === "student" ? "Student" : "Administrator"} Login </h1>

                <div className="login-card">

                <form className="login-form" onSubmit={(e) => {
                    e.preventDefault()
                   if(validateForm()) {
                    onLogin()
                   }
                }}>

                        <label htmlFor={userType === "student" ? "UserName": "rgNumber"}>{userType === "student" ? "User Name" : "Registration Number"}</label> 

                    {userType === "student" ? (

                        <input id="UserName" type="text" placeholder="Type your student name" value={username} onChange={(e) => setUsername(e.target.value)}/>
                    ): 
                        ( <input id="rgNumber" type="text" placeholder="Type your registration number"
                            value={rgNumber} onChange={(e) => setRgNumber(e.target.value)}/>)}
                        

                        <label htmlFor="email">Email:</label>
                        <input  id="email" type="email" placeholder={userType === "student" ? "Exemplo: carinha@gmail.com" : "Exemplo: admin@gmail.com"} value= {email} onChange={(e) => setEmail(e.target.value)}/>

                        <label htmlFor="password">Password:</label>

                        <input id="password" type="password" placeholder={userType === "student" ? "type your student password" : "type your administrator password"} value= {password} onChange={(e) => setPassword(e.target.value)}/>

                        {error && <p style={{ color: 'red'}}> {error}</p>}
                       

                        <button type="submit">{userType === "student" ? "Login as Student" : "Login as Administrator"}</button>

                </form>
                </div>
                    </div>
        )
    }


    export default LoginPage;