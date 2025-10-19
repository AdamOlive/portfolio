"use client";

import Image from "next/image";

export default function GameDevelopment() {
  return (
    <div className='min-h-screen'>
      <section className='py-20'>
        <div className='max-w-7xl mx-auto px-4'>
          <h1 className='text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#006D77] to-[#83C5BE] bg-clip-text text-transparent mb-12'>
            Game Development Projects
          </h1>

          <div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
            {[...Array(4)].map((_, index) => (
              <div
                key={index}
                className='group bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden'
              >
                <div className='relative aspect-video'>
                  <Image
                    src={`https://picsum.photos/1200/675?random=${index + 20}`}
                    alt={`Game project ${index + 1}`}
                    fill
                    className='object-cover transition-transform duration-500 group-hover:scale-105'
                  />
                </div>
                <div className='p-6'>
                  <h3 className='text-xl font-semibold text-gray-800 mb-2'>
                    Game Project {index + 1}
                  </h3>
                  <p className='text-gray-600 mb-4'>
                    A captivating game that combines innovative mechanics with
                    immersive storytelling. Built using modern game development
                    technologies.
                  </p>
                  <div className='flex flex-wrap gap-2'>
                    <span className='px-3 py-1 bg-[#EDF6F9] text-[#006D77] rounded-full text-sm'>
                      Unity
                    </span>
                    <span className='px-3 py-1 bg-[#EDF6F9] text-[#006D77] rounded-full text-sm'>
                      C#
                    </span>
                    <span className='px-3 py-1 bg-[#EDF6F9] text-[#006D77] rounded-full text-sm'>
                      3D Graphics
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
