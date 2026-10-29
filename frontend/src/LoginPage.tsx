import { useState }from 'react';


function LoginPage({ onLogin}: { onLogin: () => void}) {
 

    const [username,setUsername] = useState('')
    return (


        <div>
            <h1>Welcome to the store points</h1>
            <h2> Login Page</h2>

            <form onSubmit={(e) => {
                e.preventDefault()
                onLogin()
            }}>
                <div>
                    <label htmlFor="UserName"> User Name:</label>
                    <input id="UserName" type="text" placeholder="Exemplo: carinhaGenteFina123" value= {username} onChange={(e) => setUsername(e.target.value)}/>
                    <label htmlFor="email">Email:</label>
                    <input  id="email" type="email" placeholder="Exemplo: carinha@gmail.com"/>
                    <label htmlFor="password">Password:</label>
                    <input id="password" type="password" placeholder="Enter your password"/>

                    <button type="submit">Login</button>


                </div>
            </form>
        </div>
    )
}


export default LoginPage;