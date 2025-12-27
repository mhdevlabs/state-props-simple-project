import React, { useState } from 'react'
import ChangeName from './ChangeName';

const App = () => {
  const [username, setUsername] = useState("");
  const [displayName, setDisplayName] = useState("");

  const handleInput = (e) => {
    setUsername(e.target.value);
    setDisplayName(e.target.value); // əvvəl eyni olsun
  };

  return (
    <div className='flex flex-col w-screen min-h-screen items-center justify-center'>
      <h1 className='font-bold text-2xl mb-5'>State and Props</h1>

      <input
        value={username}
        onChange={handleInput}
        className='border-2 border-amber-200 rounded-md'
        type="text"
        placeholder='my wonderful name'
      />

      <div className='flex flex-col items-center mt-4 italic'>
        <p>Hi there, {username}</p>

        {/* yalnız burası dəyişəcək */}
        <p>{displayName}, you are doing great today</p>

        <ChangeName changeName={setDisplayName} />
      </div>
    </div>
  );
};

export default App;
