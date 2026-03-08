import Image from "next/image"
import Link from "next/link";

export default function Home() {
  return (
      <main className="flex flex-col items-center justify-center min-h-screen bg-[#F2EFE8] px-4">

        <div className="mx-auto max-w-xl text-center flex flex-col items-center">

          {/* Flower Logo */}
          <Image
              src="/flowers/peony.webp"
              alt="flower"
              width={90}
              height={90}
              className="mb-6"
              priority
          />

          {/* Title */}
            <Image
                src="/digibouquet.png"  // Added leading slash
                alt="Digibouquet logo"   // Better alt text
                width={700}              // Adjust width as needed
                height={90}
                className="mb-6"
                priority
            />

          {/* Subtitle */}
          <p className="text-sm tracking-widest uppercase text-gray-600 mb-8 leading-relaxed">
            Beautiful flowers <br />
            delivered digitally
          </p>

          {/* Button */}
            <Link
                href="/bouquet?mode=color"
                className="bg-black text-white px-8 py-3 text-sm tracking-wider uppercase"
            >
                Build a bouquet
            </Link>

        </div>

        <div className="mx-auto max-w-xl px-8 py-10 text-center flex flex-col items-center">
          <h3 className="text-gray-500">Made By <Link href="https://github.com/2004khushi">@Khuv</Link></h3>
        </div>

      </main>
  )
}