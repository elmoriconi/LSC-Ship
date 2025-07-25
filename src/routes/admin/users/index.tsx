import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/admin/users/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
  
  <div>
    Hello "/users/list"!
    <br></br>
    <br></br>

    {/* chiamata fetch  */}



    {/* {data.map(volo => (
      <tr key={volo.codice}>
        <td>{volo.codice}</td>
        <td>{volo.partenza}</td>
        <td>{volo.arrivo}</td>
        <td>{volo.ora_partenza}</td>
        <td>{volo.ora_arrivo}</td>
      </tr>
    ))} */}




  </div>





  )
}
