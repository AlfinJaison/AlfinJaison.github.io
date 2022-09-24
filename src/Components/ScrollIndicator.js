import React, { useEffect, useRef, useState } from "react";

import { ArrowDownOutlined } from '@ant-design/icons'

export default function ScrollIndicator() {

    const indicator = useRef()

    const handleScroll = () => {
        let opacity = 1 - Math.min(1,window.scrollY/300)
        indicator.current.style.opacity = opacity
    }

    useEffect(() => {
        window.addEventListener('scroll', handleScroll)

        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <div className="fixed bottom-5 right-5">
            <ArrowDownOutlined ref={indicator} className='text-3xl text-white animate-bounce'/>
        </div>
    )
}