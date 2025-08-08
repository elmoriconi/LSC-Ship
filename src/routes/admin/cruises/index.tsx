import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react';

export const Route = createFileRoute('/admin/cruises/')({
  component: RouteComponent,
  
})

function RouteComponent() {

  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

   useEffect(() => {
    fetch('http://localhost/api/v0/cruise')
      .then(response => {
        if (!response.ok) {
          throw new Error('Errore nella risposta');
        }
        return response.json();
      })
      .then(data => {
        setData(data);
        console.log("fetch cruises ", data);
       
      })
      .catch(err => {
        setError(err.message);
      });
  }, []); 


  
  return (
  
  <div>
    <h1>Admin Cruises</h1>
  </div>



  )

}
