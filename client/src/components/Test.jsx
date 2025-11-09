import React from 'react'
import { fetchTestEntries } from '../api/api';
import { useEffect, useState } from 'react';
const Test = () => {
      const [entries, setEntries] = useState([]);
    
      useEffect(() => {
        const getEntries = async () => {
          try {
            const data = await fetchTestEntries();
            setEntries(data);
          } catch (error) {
            console.error(error);
          }
        };
        getEntries();
      }, []);
  return (
           <div>
      <h1 className="text-3xl font-bold underline">Test Entries</h1>
      <ul>
        {entries.map((entry) => (
          <li key={entry._id}>
            {entry.name} - {entry.value}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Test