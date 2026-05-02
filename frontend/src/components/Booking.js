import React, { useState } from 'react';
import axios from 'axios';

function Booking({ movie }) {
  const [name, setName] = useState('');

  const bookTicket = async () => {
    if (name === '') {
      alert('Enter your name');
      return;
    }

    try {
      await axios.post('http://127.0.0.1:5000/book', {
        name: name,
        movie: movie
      });

      alert('Ticket Booked Successfully');
      setName('');
    } catch (error) {
      alert('Booking Failed');
    }
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Enter Your Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br />

      <button onClick={bookTicket}>
        Book Ticket
      </button>
    </div>
  );
}

export default Booking;