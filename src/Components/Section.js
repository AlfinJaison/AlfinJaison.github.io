import React from "react";

export default function Section({ type, video, title, content, links }) {

    return (
        <div className={type === 'bg' ? 'bg-[#17283b]' : ''}>

            <div className="p-10  w-full max-w-7xl columns-1 lg:columns-2 overflow-auto mx-auto"

            >

                <div className='lg:mt-10 mx-auto lg:ml-10 lg:mr-10 lg:inline-block' style={{ maxWidth: 720 }}>

                    <p className="mb-2 text-2xl text-[#dce9f7]">
                        {title}
                    </p>

                    <p className="text-justify text-[#b8c8dc]">
                        {content}
                    </p>

                    <br />


                    {
                        links.map((link, index) => (
                            <a key={title + 'Link' + index} target='_blank' href={link[1]}
                                className='mr-4 text-[#7dd3fc] transition-colors hover:text-[#bae6fd]'>
                                {link[0]}
                            </a>

                        ))
                    }


                </div>

                <video key={'video1'} className='my-4 mx-auto'
                    width="720" controls preload="metadata" muted>
                    <source src={video} type="video/mp4" />
                    Your browser does not support the video tag.
                </video>

            </div>

        </div>
    )
}