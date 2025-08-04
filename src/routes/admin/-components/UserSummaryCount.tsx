
import {
  Card,
//   CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { useEffect, useState } from "react"

import { User } from 'lucide-react';
import { Lock } from 'lucide-react';
import { ShoppingCart } from 'lucide-react';
import { Users } from 'lucide-react';





type CountUsers = {
    count: number
    count_active : number
    count_inactive : number
    admin_total: number
    admin_active: number
    admin_inactive: number
    marketing_total: number
    marketing_active: number
    marketing_inactive: number
    customer_total: number
    customer_active: number
    customer_inactive: number

}


export function CardUserCount() {
    const [data, setData] = useState<CountUsers  | null>(null)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
    async function fetchData() {

        try {
        const response = await fetch('http://localhost:8000/api/v0/users/count', {
            method: 'GET',
            credentials: 'include',
            headers: {
            'Content-Type': 'application/json',
            },
        })

        if (!response.ok) {
            throw new Error(`Errore nella richiesta: ${response.statusText}`)
        }

        const json: CountUsers = await response.json()
        setData(json)
        console.log("NUMERO UTENTI",data)
        } catch (err: any) {
        setError(err.message)
        }  
    }

    fetchData()
    }, [])

    
    if (error) return <p>Errore: {error}</p>

    
  return (
    
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-7 p-4 mt-17.5">
        <Card className="w-full bg-gradient-to-r from-blue-600 to-cyan-400 text-white">
      <CardHeader>
        <CardTitle>
          <div className="flex items-center gap-2 text-white">
            <h1 className="text-lg font-semibold">NUMERO TOTALE DI UTENTI</h1>
            <Users size={25} strokeWidth={2} />
          </div>
        </CardTitle>
        </CardHeader>

      <CardContent>
        <div className="grid grid-cols-3 gap-4 text-center">
          {/* blocchi */}
          <div>
            <p className="text-2xl uppercase">Totale</p>
            <h1 className="text-2xl font-bold">{data?.count ?? 0}</h1>
          </div>
          <div>
            <p className="text-2xl uppercase  ">attivi</p>
            <h1 className="text-2xl font-bold">{data?.count_active ?? 0}</h1>
          </div>
          <div>
            <p className="text-2xl uppercase">inattivi</p>
            <h1 className="text-2xl font-bold">{data?.count_inactive?? 0}</h1>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex-col gap-2">
      </CardFooter>
    </Card>

    <Card className="w-full bg-gradient-to-r from-blue-600 to-cyan-400 text-white">
      <CardHeader>
         <CardTitle>
          <div className="flex items-center gap-2 text-white">
            <h1 className="text-lg font-semibold">ADMIN</h1>
            <Lock size={25} strokeWidth={2} />
          </div>
        </CardTitle>
        </CardHeader>
      
      <CardContent>
        <div className="grid grid-cols-3 gap-4 text-center">
          {/* blocchi */}
          <div>
            <p className="text-2xl uppercase">Totale</p>
            <h1 className="text-2xl font-bold">{data?.admin_total ?? 0}</h1>
          </div>
          <div>
            <p className="text-2xl uppercase  ">attivi</p>
            <h1 className="text-2xl font-bold">{data?.admin_active ?? 0}</h1>
          </div>
          <div>
            <p className="text-2xl uppercase">inattivi</p>
            <h1 className="text-2xl font-bold">{data?.admin_inactive ?? 0}</h1>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex-col gap-2">
      </CardFooter>
    </Card>
    
    <Card className="w-full bg-gradient-to-r from-blue-600 to-cyan-400 text-white">
      <CardHeader>
         <CardTitle>
          <div className="flex items-center gap-2 text-white">
            <h1 className="text-lg font-semibold">MARKETING</h1>
            <ShoppingCart size={25} strokeWidth={2} />
          </div>
        </CardTitle>
        </CardHeader>
           <CardContent>
        <div className="grid grid-cols-3 gap-4 text-center">
          {/* blocchi */}
          <div>
            <p className="text-2xl uppercase">Totale</p>
            <h1 className="text-2xl font-bold">{data?.marketing_total ?? 0}</h1>
          </div>
          <div>
            <p className="text-2xl uppercase  ">attivi</p>
            <h1 className="text-2xl font-bold">{data?.marketing_active ?? 0}</h1>
          </div>
          <div>
            <p className="text-2xl uppercase">inattivi</p>
            <h1 className="text-2xl font-bold">{data?.marketing_inactive ?? 0}</h1>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex-col gap-2">
      </CardFooter>
    </Card>

     <Card className="w-full bg-gradient-to-r from-blue-600 to-cyan-400 text-white">
      <CardHeader>
         <CardTitle>
          <div className="flex items-center gap-2 text-white">
            <h1 className="text-lg font-semibold">CLIENTI</h1>
            <User size={25} strokeWidth={2} />
          </div>
        </CardTitle>
        </CardHeader>
            <CardContent>
        <div className="grid grid-cols-3 gap-4 text-center">
          {/* blocchi */}
          <div>
            <p className="text-2xl uppercase">Totale</p>
            <h1 className="text-2xl font-bold">{data?.customer_total ?? 0}</h1>
          </div>
          <div>
            <p className="text-2xl uppercase  ">attivi</p>
            <h1 className="text-2xl font-bold">{data?.customer_active ?? 0}</h1>
          </div>
          <div>
            <p className="text-2xl uppercase">inattivi</p>
            <h1 className="text-2xl font-bold">{data?.customer_inactive ?? 0}</h1>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex-col gap-2">
      </CardFooter>
    </Card>
    </div>
    
  )
}

