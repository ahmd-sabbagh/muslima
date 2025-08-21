import { google_icon } from '@/assets'
import { cn } from '@/utils/cn'
import { CLASSNAME } from '@/utils/dtos'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const SignByGoogle = ({className}:CLASSNAME) => {
    const t = useTranslations()
  return (
    <Link href={""} className={cn("flex items-center justify-center border border-[#DBDDE0] rounded-xl gap-2 h-14",className)}>
        <div className='relative w-[22px] h-[22px]'>
            <Image src={google_icon} alt='google icon' fill priority sizes='22px'/>
        </div>
        <span className='desc-color'>{t("sign_by_google")}</span>
    </Link>
  )
}

export default SignByGoogle