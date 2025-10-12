import React from 'react'
import Tabs from './tabs'

const page = () => {
  return (
    <section className="h-[100vh] md:h-full min-w-130 md:w-full my-40">
      <div className='flex justify-center'>
        <Tabs/>
      </div>
      </section>
  )
}

export default page