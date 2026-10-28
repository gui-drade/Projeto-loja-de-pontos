import './App.css'

function App() {
  const points: number = 100
  const rewards: { id: number; name: string; price: number }[] = [
     { id: 1, name: "Notebook", price: 50 },
  { id: 2, name: "Pen set", price: 30 },
  { id: 3, name: "School backpack", price: 200 },
  ]
  return (
  
    <div>
      
      <h1> Welcome to the store</h1>
      <section className="balance-card">
        <p> You have <span className='points-style'>{points}</span> points available.</p>
      </section>

            <div className="store">
              <ul className="rewards-list">
                {rewards.map((reward) => (
                  <li key={reward.id} className="card-reward">{reward.name} - {reward.price} points</li>

                ))}
              </ul>
            </div>
    </div>

  )
}

export default App;