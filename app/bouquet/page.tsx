"use client"

import Image from "next/image"
import { useState } from "react"
import { flowers } from "@/lib/flowers"
import { useBouquet } from "@/lib/bouquet-context"
import { useRouter } from "next/navigation"



export default function BouquetPage() {
    const { bouquet, addFlower, removeFlower, total } = useBouquet()
    const [hoveredId, setHoveredId] = useState<string | null>(null)
    const router = useRouter()

    const row1 = flowers.slice(0, 7)
    const row2 = flowers.slice(7)

    return (
        <main className="min-h-screen bg-[#F2EFE8] flex flex-col items-center pb-20">

            {/* Logo */}
            <Image
                src="/digibouquet.png"
                alt="Digibouquet"
                width={220}
                height={80}
                className="mt-12 mb-8"
            />

            {/* Title */}
            <h2 className="uppercase tracking-[0.25em] text-base font-semibold mb-2 text-black" style={{ color: 'black' }}>
                Pick 6 to 10 blooms!
            </h2>

            <p className="text-black mb-12 text-sm">
                Click on a flower&apos;s name to deselect it.
            </p>

            {/* Flower Grid */}
            <div className="flex flex-col items-center gap-6 max-w-5xl w-full px-6">

                {[row1, row2].map((row, rowIdx) => (
                    <div key={rowIdx} className="flex justify-center gap-4 flex-wrap">

                        {row.map((flower) => {

                            const count = bouquet[flower.id] || 0
                            const isHovered = hoveredId === flower.id

                            return (
                                <div
                                    key={flower.id}
                                    className="relative flex flex-col items-center cursor-pointer select-none"
                                    style={{ width: 120 }}
                                    onMouseEnter={() => setHoveredId(flower.id)}
                                    onMouseLeave={() => setHoveredId(null)}
                                    onClick={() => addFlower(flower.id)}
                                >

                                    {/* Count badge */}
                                    {count > 0 && (
                                        <div className="absolute -top-1 left-2 z-20 bg-black text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                                            {count}
                                        </div>
                                    )}

                                    {/* Flower Image */}
                                    <div
                                        className="transition-transform duration-150"
                                        style={{
                                            transform: isHovered ? "scale(1.07)" : "scale(1)"
                                        }}
                                    >
                                        <Image
                                            src={flower.image}
                                            alt={flower.id}
                                            width={125}
                                            height={125}
                                            className="drop-shadow-sm"
                                        />
                                    </div>

                                    {/* Tooltip */}
                                    {isHovered && (
                                        <div
                                            className="absolute z-30 bg-black border border-black shadow-xl px-4 py-3 text-center rounded"
                                            style={{
                                                bottom: "100%", // This positions it above the flower
                                                left: "50%",
                                                transform: "translateX(-50%)",
                                                minWidth: 160,
                                                marginBottom: "10px", // Adds space between tooltip and flower
                                                pointerEvents: "none",
                                            }}
                                        >
                                            <div className="font-semibold text-sm capitalize text-white">
                                                {flower.id}
                                            </div>

                                            <div className="text-xs text-gray-300">
                                                {flower.slug}
                                            </div>

                                            <div className="text-xs text-gray-400">
                                                Birth Month
                                            </div>

                                            <div className="text-xs font-medium text-white">
                                                {flower.month}
                                            </div>
                                        </div>
                                    )}

                                </div>
                            )
                        })}

                    </div>
                ))}

            </div>

            {/* Bottom Panel */}
            <div className="mt-12 flex flex-col items-center w-full">

                {/* Reserved space for chips */}
                <div className="h-[40px] flex items-center justify-center gap-3 flex-wrap">

                    {Object.entries(bouquet).map(([id, count]) => {
                        if (!count) return null

                        return (
                            <button
                                key={id}
                                onClick={(e) => {
                                    e.stopPropagation()
                                    removeFlower(id)
                                }}
                                className="border border-black rounded-full px-4 py-1 text-xs uppercase tracking-wider hover:bg-black hover:text-white transition"
                                style={{ color: 'black' }} // Force black with inline style
                            >
                                {id} x{count}
                            </button>
                        )
                    })}

                </div>

                {/* Next Button */}
                <button
                    onClick={() => router.push("/bouquet/final")}
                    disabled={total < 6 || total > 10}
                    className={`mt-6 px-8 py-2 uppercase tracking-[0.2em] text-sm transition border
          ${
                        total >= 6 && total <= 10
                            ? "bg-black text-white border-black hover:bg-gray-900"
                            : "bg-transparent text-gray-600 border-gray-600 cursor-not-allowed"
                    }
        `}
                >
                    NEXT
                </button>

            </div>

        </main>
    )
}