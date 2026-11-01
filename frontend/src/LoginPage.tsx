    import { useState }from 'react';
    import './LoginPage.css'


    function LoginPage({ onLogin}: { onLogin: () => void}) {
    

        const [username,setUsername] = useState('')
        const [email,setEmail] = useState('')
        const [password,setPassword] = useState('')
        const [error,setError] = useState('')
        return (


            <div className="login-Container">
                <h1>Welcome to the store points</h1>
                <h2> Login Page</h2>

                <form className="login-form" onSubmit={(e) => {
                    e.preventDefault()
                    if(username.trim() === '' || email.trim() === '' || password.trim() === ''){
                        setError('Please fill in all fields')
                        return
                    }
                    onLogin()
                }}>
                    <div className="login-form-fields">
                        <label htmlFor="UserName"> User Name:</label> 
                        <input id="UserName" type="text" placeholder="Exemplo: carinhaGenteFina123" value= {username} onChange={(e) => setUsername(e.target.value)}/>

                        <label htmlFor="email">Email:</label>
                        <input  id="email" type="email" placeholder="Exemplo: carinha@gmail.com" value= {email} onChange={(b) => setEmail(b.target.value)}/>

                        <label htmlFor="password">Password:</label>

                        <input id="password" type="password" placeholder="Enter your password" value= {password} onChange={(c) => setPassword(c.target.value)}/>

                        {error && <p style={{ color: 'red'}}> {error}</p>}

                        <button type="submit">Login</button>


                    </div>
                </form>
            </div>
        )
    }


    export default LoginPage;