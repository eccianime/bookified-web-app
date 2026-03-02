import Image from 'next/image';
import React from 'react';

function HeroSection() {
  return (
    <div className=' bg-[#f8f4e9] flex items-center justify-center px-5 mb-10 md:mb-16'>
      <div className='bg-[#f3e4c7] rounded-[14px] p-6 md:p-8 lg:p-10 max-w-6xl w-full relative overflow-hidden'>
        <div className='flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-8'>
          {/* Left Section - Your Library */}
          <div className='flex-1 max-w-md text-center lg:text-left'>
            <h1 className='text-3xl md:text-4xl lg:text-5xl font-bold text-[#212a3b] mb-4 font-serif leading-tight'>
              Your Library
            </h1>
            <p className='text-base md:text-lg text-[#3d485e] mb-6 leading-relaxed'>
              Convert your books into interactive AI conversations. Listen,
              learn, and discuss your favorite reads.
            </p>
            <button className='inline-flex items-center justify-center gap-2 bg-white text-[#212a3b] px-6 py-3 rounded-[10px] font-bold text-base md:text-lg transition-all hover:bg-gray-50 hover:shadow-lg w-full lg:w-fit'>
              <span>+ Add new book</span>
            </button>
          </div>

          {/* Center Section - Illustration */}
          <div className='flex-1 max-w-md flex items-center justify-center'>
            <div className='relative w-full h-64 md:h-80 flex items-center justify-center'>
              {/* Vintage Books Illustration */}
              <Image
                src='/assets/hero-illustration.png'
                alt='Hero Illustration'
                width={520}
                height={220}
              />
            </div>
          </div>

          {/* Right Section - Steps Card */}
          <div className='flex-1 max-w-md'>
            <div className='bg-white rounded-[10px] p-6'>
              <div className='space-y-4'>
                {/* Step 1 */}
                <div className='flex items-start gap-3'>
                  <div className='w-8 h-8 min-w-8 rounded-full bg-[#fff6e5] border-2 border-[#212a3b] flex items-center justify-center font-semibold text-sm'>
                    1
                  </div>
                  <div>
                    <strong className='font-bold text-base text-[#212a3b] leading-6'>
                      Upload PDF
                    </strong>
                    <p className='text-sm text-[#3d485e] leading-5'>
                      Add your book file
                    </p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className='flex items-start gap-3'>
                  <div className='w-8 h-8 min-w-8 rounded-full bg-[#fff6e5] border-2 border-[#212a3b] flex items-center justify-center font-semibold text-sm'>
                    2
                  </div>
                  <div>
                    <strong className='font-bold text-base text-[#212a3b] leading-6'>
                      AI Processing
                    </strong>
                    <p className='text-sm text-[#3d485e] leading-5'>
                      We analyze the content
                    </p>
                  </div>
                </div>

                {/* Step 3 */}
                <div className='flex items-start gap-3'>
                  <div className='w-8 h-8 min-w-8 rounded-full bg-[#fff6e5] border-2 border-[#212a3b] flex items-center justify-center font-semibold text-sm'>
                    3
                  </div>
                  <div>
                    <strong className='font-bold text-base text-[#212a3b] leading-6'>
                      Voice Chat
                    </strong>
                    <p className='text-sm text-[#3d485e] leading-5'>
                      Discuss with AI
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroSection;
