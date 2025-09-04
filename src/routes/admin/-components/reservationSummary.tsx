
import { columns } from './columnsSummaryIndex'
import { type Payment } from './columnsSummaryIndex'
import { DataTable } from './DataTable'

type Props = {
  data: Payment[] | undefined
  isLoading: boolean
  error: unknown
}

export default function SummaryReservation({ data, isLoading, error }: Props) {
  
  if (isLoading) return <div>Caricamento...</div>
  if (error) return <div>Errore nel caricamento dei dati</div>
  if (!data) return <div>Nessun dato disponibile</div>

  return (
    <div className="container mx-auto py-10">
      <DataTable columns={columns} data={data} column_filter=  'customer_email' message_filter = 'filter by email...' />
    </div>
  )
}
