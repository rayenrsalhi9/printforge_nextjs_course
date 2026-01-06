import Link from 'next/link';
import Image from 'next/image';
import HeroImage from '@/public/hero.png';

export default function Home() {
  return (
    <main className="px-6 py-12 md:px-12 lg:px-20 min-h-[calc(100vh-105px)] flex flex-col-reverse md:flex-row items-center gap-8 md:gap-12">
      {/* Text Section */}
      <section className="flex-1 text-center md:text-left">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-gray-900">
          Discover what&apos;s possible with{' '}
          <span className="text-indigo-600">3D printing</span>
        </h1>
        <p className="mt-4 text-lg md:text-xl text-gray-700 max-w-xl">
          Join our community of creators and explore a vast library of user-submitted models.
        </p>
        <div className="mt-8">
          <Link
            href="/models"
            prefetch={false}
            className="inline-block px-6 py-3 bg-indigo-600 text-white text-lg font-semibold rounded-lg shadow-md hover:bg-indigo-700 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-indigo-300 transition-all"
          >
            Explore Models
          </Link>
        </div>
      </section>

      {/* Image Section */}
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
    </main>
  );
}