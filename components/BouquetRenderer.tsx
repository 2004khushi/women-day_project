"use client"

import Image from "next/image"

export default function BouquetRenderer({ flowers }: { flowers: string[] }) {

    const BUSH_W = 380
    const BUSH_H = 380

    // [x from container center, y from container bottom, size]
    const positions: [number, number, number][] = [
        [  0,  370, 115],  // top center
        [-80,  340, 108],  // upper left
        [ 75,  335, 108],  // upper right
        [-45,  295, 112],  // mid left
        [ 50,  290, 112],  // mid right
        [  0,  285, 120],  // center
        [-75,  255, 108],  // lower left
        [ 70,  250, 108],  // lower right
        [  0,  235, 110],  // lowest (merges into bush)
    ]

    const containerW = 500
    const containerH = 550

    return (
        <div
            style={{
                position: "relative",
                width: containerW,
                height: containerH,
            }}
        >
            {/* Bush pinned to bottom-center */}
            <Image
                src="/flowers/bush.png"
                alt="bush"
                width={BUSH_W}
                height={BUSH_H}
                style={{
                    position: "absolute",
                    bottom: 0,
                    left: "50%",
                    transform: "translateX(-50%)",
                    zIndex: 3,
                }}
            />

            {/* Flowers pinned to bottom, offset upward */}
            {flowers.map((flower, i) => {
                const [x, yFromBottom, size] = positions[i % positions.length]
                const rotation = ((i * 43) % 26) - 13

                return (
                    <div
                        key={i}
                        style={{
                            position: "absolute",
                            bottom: yFromBottom - size / 2,
                            left: "50%",
                            width: size,
                            height: size,
                            transform: `translateX(calc(-50% + ${x}px)) rotate(${rotation}deg)`,
                            zIndex: i + 4,  // flowers always above bush (z:3)
                        }}
                    >
                        <Image
                            src={`/flowers/${flower}.webp`}
                            alt={flower}
                            width={size}
                            height={size}
                            style={{ objectFit: "contain" }}
                        />
                    </div>
                )
            })}
        </div>
    )
}