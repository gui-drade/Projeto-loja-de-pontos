import './App.css'
import LoginPage from './LoginPage'
import {useState} from 'react'

function App() {
  const points: number = 100
  const rewards: { id: number; name: string; price: number }[] = [
     { id: 1, name: "Notebook", price: 50 },
  { id: 2, name: "Pen set", price: 30 },
  { id: 3, name: "School backpack", price: 200 },
  ]
  const [userType,setUserType] = useState<"student" | "admin">("student")
  const [userLoggedIn, setUserLoggedIn] = useState<"" | "student" | "admin">("")
  function logout() {
   setUserLoggedIn("")
  }
  return (
     <div>
    
     
      {userLoggedIn === "" ? (
         <>
         
         <button onClick={() => setUserType("student")}> Login as Student</button>
          <button onClick={() => setUserType("admin")}> Login as Administrator</button>
          <LoginPage onLogin={() => setUserLoggedIn(userType)} userType={userType} />
          </>
         ) : userLoggedIn === "student" ? (
            <>
              <section>
               <h1>welcome to the store, Student</h1>
               <p>points: <span className="points-style">{points}</span></p>
              </section>
              <div>
                 <ul>
               {rewards.map((reward) => (

              <li key={reward.id}>{reward.name}: {reward.price}</li>
               ))}
                 </ul>
              </div>
                <button onClick={logout}>logout</button>
               
            </>
         ) : (
            <>
            <h1> welcome to the admin dashbord</h1>
            <div></div>
            <button onClick={logout}>logout</button>
            </>
         )}
          
     </div>
  )
}

export default App;