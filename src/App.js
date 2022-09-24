// import logo from './logo.svg';
// import './App.css';
import React, { useEffect, useState } from 'react';
import ScrollIndicator from './Components/ScrollIndicator';
import Section from './Components/Section';

function App() {

  const [content, setContent] = useState([])

  useEffect(() => {

    fetch('https://alfinjaison.github.io/Assets/Content.json')
      .then((response) => response.json())
      .then((json) => setContent(json));

  }, [])

  return (
    <div className="overflow-auto pb-28 w-full min-h-screen bg-gradient-to-r from-slate-800 to-slate-600 ">

      <ScrollIndicator/>

      <div className="container mx-auto max-w-lg mt-36 px-10">

        <p className=" text-slate-300 mb-2 text-lg">
          Software Developer
        </p>

        <p className="font-bold text-slate-300 text-4xl tracking-wider">
          Alfin Jaison
        </p>

        <p className=" text-slate-300 mt-4 text-justify">
          Experienced in software development and testing, as well as deployment and support using agile development methodologies.
          Proficient in Web and Cross Platform Mobile development.
          Knowledgeable in various platforms and languages.
        </p>

      </div>

      <a className='hover:bg-slate-600 mt-16 mx-auto block w-32 leading-10 h-11 border-2 text-center text-slate-300 rounded-full'
        href={'/Alfin-CV.pdf'} download="Alfin-CV.pdf">Download CV</a>



      <p className='mx-auto mt-72 mb-16 w-max text-slate-300 text-2xl border-b-2 border-gray-600 '>
        My Works
      </p>


      {
        content.map((item, index) => {
          const { title, content, links, videoLink } = item
          return (
            <Section
              type={index % 2 === 0 ? 'bg' : 'no-bg'}
              key={'section' + index}
              video={videoLink}
              title={title}
              content={content}
              links={links}
            />
          )
        })
      }
     

      {/* <div class=" absolute top-1 left-16 container mx-auto bg-slate-800/40  w-28 h-28 backdrop-blur-sm">

      </div> */}

    </div>
  );
}

export default App;
