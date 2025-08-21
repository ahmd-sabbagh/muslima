import { like } from '@/assets'
import Image from 'next/image'
import React from 'react'

const AddFavorite = () => {
  return (
    <button type="button" className='relative w-6 h-5'>
        <Image src={like} alt='heart icon' loading='lazy' fill sizes='24px' />
    </button>
  )
}

export default AddFavorite