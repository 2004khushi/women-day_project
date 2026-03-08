"use client"

import { useBouquet } from "@/lib/bouquet-context"
import BouquetRenderer from "@/components/BouquetRenderer"
import Confetti from "react-confetti"
import Image from "next/image"

export default function FinalBouquetPage(){

    const {bouquet} = useBouquet()

    // expand flowers
    const flowers:string[] = []

    Object.entries(bouquet).forEach(([id,count])=>{
        for(let i=0;i<count;i++){
            flowers.push(id)
        }
    })

    return(

        <main className="min-h-screen bg-[#F2EFE8] flex flex-col items-center justify-center">

            <Confetti />

            {/* logo */}

            <Image
                src="/digibouquet.png"
                alt="logo"
                width={220}
                height={80}
                className="mb-10"
            />

            <div className="mb-10 text-center">
                <p
                    className="uppercase tracking-[0.3em] text-xl leading-[2.2] mb-3"
                    style={{
                        fontFamily: "Georgia, serif",
                        color: "#8B5E83",
                        letterSpacing: "0.25em",
                        textShadow: "0 1px 2px rgba(139,94,131,0.15)",
                    }}
                >
                    You are a garden in a world of concrete;
                    <br />
                    blooming wherever you choose to stand.
                </p>


                <BouquetRenderer flowers={flowers}/>
            </div>



        </main>

    )
}