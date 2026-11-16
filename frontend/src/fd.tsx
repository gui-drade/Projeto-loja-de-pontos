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