"use client"

import { createContext, useContext, useState } from "react"

type BouquetState = {
    [key:string]: number
}

type ContextType = {
    bouquet:BouquetState
    addFlower:(id:string)=>void
    removeFlower:(id:string)=>void
    total:number
}

const BouquetContext = createContext<ContextType | null>(null)

export function BouquetProvider({children}:{children:React.ReactNode}){

    const [bouquet,setBouquet] = useState<BouquetState>({})

    const total = Object.values(bouquet).reduce((a,b)=>a+b,0)

    const addFlower = (id:string)=>{
        if(total>=10) return

        setBouquet(prev=>({
            ...prev,
            [id]:(prev[id]||0)+1
        }))
    }

    const removeFlower = (id:string)=>{
        setBouquet(prev=>{
            const count = prev[id] || 0
            if(count<=1){
                const copy={...prev}
                delete copy[id]
                return copy
            }

            return {...prev,[id]:count-1}
        })
    }

    return(
        <BouquetContext.Provider value={{bouquet,addFlower,removeFlower,total}}>
            {children}
        </BouquetContext.Provider>
    )
}

export function useBouquet(){
    const ctx = useContext(BouquetContext)
    if(!ctx) throw new Error("Use inside provider")
    return ctx
}