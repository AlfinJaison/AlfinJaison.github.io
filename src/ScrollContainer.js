import React, { useEffect, useRef } from "react";

export default function ScrollContainer({ scrollY, children }) {

    const containerRef = useRef();

    useEffect(()=>{
        
        let eleTop = containerRef.current.offsetTop
        let top = scrollY
        let bot = scrollY + window.innerHeight
        
        let distanceFromBot = bot - eleTop - 100
        
        distanceFromBot = Math.max(0,distanceFromBot)
        distanceFromBot = Math.min(500,distanceFromBot)
        
        let opacity = distanceFromBot/500
        containerRef.current.style.opacity = opacity

        console.log(opacity)

    },[scrollY])

    return (
        <div ref={containerRef}>
            {children}
        </div>
    )
}