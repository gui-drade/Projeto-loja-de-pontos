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


            <div className={`login-container  ${userType} bg-white rounded-lg shadow-md p-5 w-full max-w-md mx-auto`}>

                <div className="login-card">

                <form className="login-form" onSubmit={(e) => {
                    e.preventDefault()
                   if(validateForm()) {
                    onLogin()
                   }
                }}>
                     <h2 className="font-bold text-2xl text-gray-700 text-center mb-6 ">{userType === "student" ? "Student" : "Administrator "} Login </h2>

                        <label htmlFor={userType === "student" ? "userName": "rgNumber"}>{userType === "student" ? "User Name" : "Registration Number"}</label> 

                    {userType === "student" ? (

                        <input id="userName" type="text" placeholder="Type your student name" value={username} onChange={(e) => setUsername(e.target.value)} className="max-w border border-gray-700 rounded-lg p-5 mb-2 "/>
                    ): 
                        ( <input id="rgNumber" type="text" placeholder="Type your registration number"
                            value={rgNumber} onChange={(e) => setRgNumber(e.target.value)} className="w-full border border-gray-300 rounded-lg p-3 mb-4"/>)}
                        

                        <label htmlFor="email">Email:</label>
                        <input  id="email" type="email" placeholder={userType === "student" ? "Exemplo: carinha@gmail.com" : "Exemplo: admin@gmail.com"} value= {email} onChange={(e) => setEmail(e.target.value)} className="w-full border border-gray-300 rounded-lg p-3 mb-4"/>

                        <label htmlFor="password">Password:</label>

                        <input id="password" type="password" placeholder={userType === "student" ? "type your student password" : "type your administrator password"} value= {password} onChange={(e) => setPassword(e.target.value)} className="w-full border border-gray-300 rounded-lg p-3 mb-4"/>

                        {error && <p style={{ color: 'red'}}> {error}</p>}
                       

                        <button type="submit" className="w-full bg-blue-600 text-white rounded-lg p-3 hover:bg-blue-700">{userType === "student" ? "Login as Student" : "Login as Administrator"}</button>

                </form>
                
                </div>
                </div>
        )
    }


    export default LoginPage;