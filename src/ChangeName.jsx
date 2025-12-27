import React from 'react';

const ChangeName = ({ changeName }) => {
  return (
    <button
      onClick={() => changeName("there")}
      className='not-italic mt-2'
    >
      Hide My Name
    </button>
  );
};

export default ChangeName;
