'use client';

// import fs from 'node:fs/promises';
import { useState, use } from 'react';

export default function UsePromiseDemo({ usersPromise }) {
// export default function UsePromiseDemo() {
  const users = use(usersPromise);
  const [count, setCount] = useState(0);
//   await new Promise((resolve) => setTimeout(resolve, 2000));
//   const data = await fs.readFile('dummy-db.json', 'utf-8');
//   const users = JSON.parse(data);
  return (
    <div className='rsc'>
      <h2>RSC with Data Fetching</h2>
      <p>
        Uses <strong>async / await</strong> for data fetching.
      </p>
      <p>
        <button onClick={() => setCount((prevCount) => prevCount + 1)}>
            Increment
        </button>
        <span>{count}</span>
      </p>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} ({user.title})
          </li>
        ))}
      </ul>
    </div>
  );
}