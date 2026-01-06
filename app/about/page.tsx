import HeroImage from '@/public/hero.png';
import Image from 'next/image';
export default function About() {
  return (
    <main className="px-6 py-12 md:px-12 lg:px-20 min-h-[calc(100vh-105px)]">
      {/* Image Section */}
      <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
        <section className="flex-1 w-full">
          <div className="relative w-full h-64 md:h-96 lg:h-112 rounded-2xl overflow-hidden shadow-xl">
            <Image
              src={HeroImage}
              alt="3D printed models showcase"
              fill
              className="object-cover"
              priority
            />
          </div>
        </section>
        
        <section className="flex-1 text-center md:text-left">
          <p className="text-lg text-indigo-600 font-semibold mb-2">About PrintForge</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-gray-900 mb-6">
            Empowering makers worldwide
          </h1>
          <div className="space-y-4 text-lg md:text-xl text-gray-700 max-w-2xl">
            <p>
              Founded in 2023, PrintForge has quickly become the go-to platform for 3D printing enthusiasts, makers, and professional designers to share and discover amazing STL files for 3D printing.
            </p>
            <p>
              Our mission is to foster a vibrant community where creativity meets technology, enabling anyone to bring their ideas to life through 3D printing.
            </p>
          </div>
        </section>
      </div>

      <hr className="w-full border-t border-gray-200 my-12" />

      <section className="text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight text-gray-900 mb-6">
          Our Vision
        </h2>
        <div className="space-y-4 text-lg md:text-xl text-gray-700 max-w-2xl mx-auto">
          <p>
            At PrintForge, we believe that 3D printing is revolutionizing the way we create, prototype, and manufacture. Our platform serves as a bridge between designers and makers, enabling the sharing of knowledge and creativity that pushes the boundaries of what&apos;s possible with 3D printing.
          </p>
          <p>
            Whether you&apos;re a hobbyist looking for your next weekend project, an educator seeking teaching materials, or a professional designer wanting to share your creations, PrintForge provides the tools and community to support your journey in 3D printing.
          </p>
        </div>
      </section>
    </main>
  );
}
