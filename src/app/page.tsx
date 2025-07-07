import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#144650] flex items-center justify-center p-4">
      <div className="max-w-2xl mx-auto text-center space-y-8">
        {/* Logo */}
        <div className="flex flex-col items-center space-y-6">
          <Image
            src="/logo.svg"
            alt="Company Logo"
            width={240}
            height={240}
            priority
            className="rounded-lg"
          />
          
          {/* Crystal Football Text */}
          <h1 className="font-[family-name:var(--font-poppins)] text-4xl md:text-5xl font-bold tracking-wide text-white">
            <span>Crystal Football</span>
          </h1>
        </div>
      </div>
    </div>
  );
}
