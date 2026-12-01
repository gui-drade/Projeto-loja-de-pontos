
import LoginPage from './LoginPage'
import {useState} from 'react'

function App() {
  const points: number = 100
  const rewards: { id: number; name: string; price: number, image:string }[] = [
  { id: 1, name: "Notebook", price: 50, image: "https://images.pexels.com/photos/12932629/pexels-photo-12932629.jpeg" },
  { id: 2, name: "Pen set", price: 30, image: "https://images.pexels.com/photos/6187604/pexels-photo-6187604.jpeg" },
  { id: 3, name: "School backpack", price: 200, image: "https://media.istockphoto.com/id/185332097/photo/backpack-isolated-on-a-white-background.jpg?s=1024x1024&w=is&k=20&c=NKTK_6RopzT2xKnbL0msW_JEizRjPo9Nzd6D123pbeI=" },
  {id: 4, name:"Water bottle", price:20, image:"https://images.pexels.com/photos/7767754/pexels-photo-7767754.jpeg" },
  {id: 5, name:"Lunchbox", price:40, image:"https://images.pexels.com/photos/5971972/pexels-photo-5971972.jpeg" },
  {id: 6, name:"Calculator", price:80, image:"https://pixabay.com/images/download/alexanderstein-calculator-168360_1920.jpg" },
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
         <div className="bg-gray-300 min-h-screen p-6 flex flex-col items-center justify-center gap-4">
          <LoginPage onLogin={() => setUserLoggedIn(userType)} userType={userType} />
             <button onClick={() => setUserType(userType === "student" ? "admin" : "student")} className="text-blue-600 underline hover:text-blue-800 transition-colors duration-300 ">{userType === "student" ? "Are you an administrator? " : "Are you an student? "} Login here</button>
         </div>
          </>
         ) : userLoggedIn === "student" ? (
            <>
              <div className="bg-gray-500 border-gray-200 rounded-xl p-6 max-w-4xl mx-auto border ">
               <h1 className="text-2xl font bold text-blue-900 mb-4">welcome to the store, Student</h1>
               <p className="text-gray-300 text-lg ">points: <span className="font-bold text-blue-700 text-2xl">{points}</span></p>
              </div>
              <div>
                 <ul className="grid grid-cols-2 gap-4 list-none mb-4">
               {rewards.map((reward) => (

              <li key={reward.id}  className="bg-gray-200 rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-200 ">
               <h2 className="bg-white rounded-xl p-4  shadow-md  border border-blue-500">{reward.name}</h2> 
               <img src={reward.image} alt={reward.name}  className="w-full h-40 object-cover rounded-lg"></img>
               <span className="text-gray-500 text-lg font-bold"> Price:</span>
                <p className="text-black text-xl">{reward.price} points </p>
              </li>
               ))}
                 </ul>
              </div>
                <button onClick={logout} className="bg-red-500 font-bold  rounded-lg p-2 text-white hover:bg-red-700 transition-colors duration-300 ">logout</button>
               
            </>
         ) : (
            <>
            <div className="bg-gray-800 gap-6 flex justify-between items-center p-4 rounded-none">
             
            <h3 className=" text-white text-2xl font-bold"> School rewards store</h3>
            <div className="flex gap-4 items-center">
            <p className="text-white"> Admin - Fernando Wallace</p>
            <button onClick={logout} className="bg-gray-600 font-bold  rounded-lg p-2 text-white hover:bg-gray-700 transition-colors duration-300">logout</button>

            </div>
            </div>
            <div className="bg-linear-to-r from-gray-800  to-blue-900 p-6  min-h-screen">
               <div className="grid grid-cols-2 gap-6 p-6">

               <div className="bg-gray-700 rounded-xl p-6 shadow-lg ">
                  <h2><span className="text-white text-1xl">Total Students </span></h2>
                  <p className="text-xl text-white">150</p>
               </div>

               <div className="bg-gray-700 rounded-xl p-6 shadow-lg">
                  <h2><span className="text-white text-1xl">Total Rewards</span></h2>
                  <p className="text-xl text-white">25</p>
               </div>

            </div>
            </div>

            </>
         )}
          
     </div>
     
  )
}

export default App;