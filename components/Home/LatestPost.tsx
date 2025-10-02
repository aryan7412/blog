import React from 'react'
import Image from 'next/image'

const LatestPost = () => {
    return (
        <div className='ml-24 mt-20'>
            <div className='flex gap-5'>
                {/* Heading */}
                <div className='w-1/2 text-[6rem] font-bold leading-none tracking-tight uppercase'>Don't Close Your Eyes</div>
                {/* Description */}
                <div className='w-1/2'>
                    <div className='text-lg'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo necessitatibus ullam, quaerat consequuntur officia reiciendis ipsa rerum deserunt tenetur illum earum numquam eos blanditiis modi sed, sint, officiis provident magnam.</div>
                    <div className='flex justify-between items-end mt-4'>
                        <div className='flex gap-[0.3rem]'>
                            <p className='font-bold'>Date:</p>
                            <p>16 March 2025</p>
                        </div>
                        <div className='flex gap-[0.3rem]'>
                            <p className='font-bold'>Duration:</p>
                            <p>5 Min</p>
                        </div>
                    </div>
                </div>
            </div>
            {/* Image */}
            <div style={{
                width: '1210px',
                height: '685.71px',
                overflow: 'hidden',
            }} className='mt-20'>
                <Image
                    src="/TestImage.webp"
                    alt='TestImage'
                    height={720}
                    width={1440} />
            </div>
        </div>
    )
}

export default LatestPost