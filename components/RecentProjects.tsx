import { projects } from '@/data'
import { div } from 'motion/react-client'
import React from 'react'
import { PinContainer } from './ui/3d-pin'
import { FaLocationArrow } from 'react-icons/fa'

const RecentProjects = () => {
  return (
    <div className="py-30 dark:text-white text-black" id="projects">
        <h1 className="dark:text-white text-3xl text-black text-center md:text-4xl lg:text-6xl font-bold">
            A small selection of { ' ' }
            <span className="text-green-300">
                
                recent projects
                
            </span>
        </h1>
        <div className='flex flex-wrap items-center justify-center p-4 gap-x-24 gap-y-8 mt-10'>
            {
              projects.map(( { id, title, des, img, iconLists, link, directory}) => (

                    <div key={id} className='sm:h-164 h-128 lg:min-h-130 flex items-center justify-center sm:w-142.5 w-[80vw]'>
                        <PinContainer
                            title={link}
                            href={link}
                        >
                            <div className='relative flex items-center justify-center sm:w-142.5 w-[80vw] overflow-hidden sm:h-[40vh] h-[30vh] mb-10'>

                                <div className={`${id === 2 && `w-auto h-auto justify-center items-center`}relative w-full h-full overflow-hidden lg:rounded-3xl bg-[#13162D]`}>

                                    <img src="/bg.png" alt="bg-img" />

                                </div>
                            
                                <img src={img} alt={title} className='z-10 absolute bottom-0 h-full w-full'/>

                            </div>

                            <h1 className='font-bold lg:text-2xl md:text-1xl text-base line-clamp-1'>
                                {title}
                            </h1>

                            <p className='lg:text-xl lg:font-normal font-light text-sm line-clamp-4'>
                                {des}
                            </p>

                            <div className='flex items-center justify-between mt-7 mb-3'>

                                <div className='flex items-center'>
                                    {iconLists.map((icon, index) => 
                                        (
                                            <div key={icon} className='border border-white/20 rounded-full bg-black lg:w-10 lg:h-10 w-8 h-8 flex justify-center items-center'
                                            style={{
                                                transform: `translateX(-${5*index*2}px)`}}>

                                                <img src={icon} alt={icon} className='p-2' />

                                            </div>
                                        )
                                    )
                                    }
                                </div>

                                <div className='flex justify-center items-center'>
                                    <p className='flex lg:text-xl md:text-xs text-sm text-purple'>
                                        {directory}
                                        <FaLocationArrow  className='ms-3' color='#CBACF9'/>
                                    </p>
                                </div>

                            </div>
                        </PinContainer>
                    </div>
              ))
            }
        </div>
    </div>
  )
}

export default RecentProjects