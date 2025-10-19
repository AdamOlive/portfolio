"use client";

import Image from "next/image";
import Link from "next/link";
import { highlights, colors, animations } from "@/constants/theme";

export default function Home() {
  return (
    <div className='min-h-screen'>
      {/* Hero Section */}
      <section className='relative h-[45vh] flex items-center justify-center bg-[#1a1a1a]/50'>
        <div className='text-center space-y-4 max-w-4xl mx-auto px-4'>
          <h1 className='text-5xl md:text-7xl font-bold bg-gradient-to-r from-[#83C5BE] to-[#006D77] bg-clip-text text-transparent'>
            Adam Oliver - Portfolio
          </h1>
          <p className='text-xl md:text-2xl text-gray-200'>
            Blending creative photography with innovative game development
          </p>
        </div>
      </section>

      <div className='pulsing-separator w-full max-w-4xl mx-auto' />

      {/* About Section */}
      <section className='py-20'>
        <div className='max-w-4xl mx-auto px-4'>
          <h2 className='text-3xl font-semibold text-[#83C5BE] mb-8'>
            About Me
          </h2>
          <div className='prose prose-lg'>
            <p className='text-gray-200'>
              I'm a multidisciplinary creative focusing on photography and game
              development. With a passion for capturing moments and creating
              interactive experiences, I bring unique perspectives to both
              visual arts and digital entertainment.
            </p>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className='py-20'>
        <div className='max-w-7xl mx-auto px-4'>
          <h2 className='text-3xl font-semibold text-[#83C5BE] mb-12'>
            Highlights
          </h2>

          {/* Photography Highlight */}
          <div className='mb-20'>
            <div className='flex justify-between items-center mb-8'>
              <h3 className='text-2xl font-medium text-gray-200'>
                {highlights.photography.title}
              </h3>
              <Link
                href='/photography'
                className='group flex items-center space-x-2 text-[#83C5BE] hover:text-[#006D77] transition-colors'
              >
                <span>View All</span>
                <svg
                  className='w-5 h-5 transform group-hover:translate-x-1 transition-transform'
                  fill='none'
                  viewBox='0 0 24 24'
                  stroke='currentColor'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M9 5l7 7-7 7'
                  />
                </svg>
              </Link>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
              {highlights.photography.images.map((img, index) => (
                <div
                  key={index}
                  className='relative aspect-[4/3] overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300'
                >
                  <Image
                    src={img}
                    alt={`Photography highlight ${index + 1}`}
                    fill
                    className='object-cover hover:scale-105 transition-transform duration-500'
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Game Development Highlight */}
          <div>
            <div className='flex justify-between items-center mb-8'>
              <h3 className='text-2xl font-medium text-gray-200'>
                {highlights.gameDev.title}
              </h3>
              <Link
                href='/game-development'
                className='group flex items-center space-x-2 text-[#83C5BE] hover:text-[#006D77] transition-colors'
              >
                <span>View All</span>
                <svg
                  className='w-5 h-5 transform group-hover:translate-x-1 transition-transform'
                  fill='none'
                  viewBox='0 0 24 24'
                  stroke='currentColor'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M9 5l7 7-7 7'
                  />
                </svg>
              </Link>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
              {highlights.gameDev.images.map((img, index) => (
                <div
                  key={index}
                  className='relative aspect-[4/3] overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300'
                >
                  <Image
                    src={img}
                    alt={`Game development highlight ${index + 1}`}
                    fill
                    className='object-cover hover:scale-105 transition-transform duration-500'
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
