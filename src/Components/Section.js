import React from "react";

export default function Section({ type, video, title, content, links }) {

    return (
        <div className={type === 'bg' ? 'bg-slate-800 bg-opacity-20' : ''}>

            <div className="p-10  w-full max-w-7xl columns-1 lg:columns-2 overflow-auto mx-auto"

            >

                <div className='lg:mt-10 mx-auto lg:ml-10 lg:mr-10 lg:inline-block' style={{ maxWidth: 720 }}>

                    <p className=" text-slate-300 text-2xl mb-2 ">
                        {title}
                    </p>

                    <p className=" text-slate-300  text-justify">
                        {content}
                    </p>

                    <br />


                    {
                        links.map((link, index) => (
                            <a key={title + 'Link' + index} target='_blank' href={link[1]}
                                className='mr-4 text-blue-500'>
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