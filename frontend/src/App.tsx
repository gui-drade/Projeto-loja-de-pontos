import './App.css'
import LoginPage from './LoginPage'
import {useState} from 'react'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const points: number = 100
  const rewards: { id: number; name: string; price: number }[] = [
     { id: 1, name: "Notebook", price: 50 },
  { id: 2, name: "Pen set", price: 30 },
  { id: 3, name: "School backpack", price: 200 },
  ]
  return (
     <div>
      {isLoggedIn ? (
        <div>
          <h1> Welcome to the store points</h1>
          <section className='points-section'>
          <p> Your points <span className='points-style'>{points}</span></p>
          </section>
            <div className='store'>
              <ul className='rewards-list'>
                {rewards.map((reward) => (
                  <li key={reward.id} className='card-reward'> {reward.name} - {reward.price} points</li>
                ))}
              </ul>
            </div>
        </div>
      ) : <LoginPage onLogin={() => setIsLoggedIn(true)} />}
     </div>
  )
}

export default App;