// import logo from './logo.svg';
// import './App.css';
import React, { useEffect, useState } from 'react';
import Section from './Components/Section';

function App() {

  const [content, setContent] = useState([])

  useEffect(() => {

    fetch('https://alfinjaison.github.io/Assets/Content.json')
      .then((response) => response.json())
      .then((json) => setContent(json));

  }, [])

  return (
    <div className="overflow-auto pb-28 w-full min-h-screen bg-[#101923]">

      <header className="mx-auto max-w-7xl px-10 pt-12 pb-10 sm:pt-16 sm:pb-14 lg:pl-20">
        <div className="flex flex-col items-start">
          <h1 className="text-[#eef6ff] text-5xl leading-tight sm:text-6xl tracking-wider">
            Alfin Jaison
          </h1>

          <p className="mt-4 border-l-2 border-[#67d4ff] pl-3 text-lg text-[#b8c8dc] sm:text-xl">
            Software Developer
          </p>

          <nav aria-label="Profile links" className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm sm:text-base">
            <a className="text-[#7dd3fc] underline-offset-4 transition-colors hover:text-[#bae6fd] hover:underline" href="https://github.com/AlfinJaison" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a className="text-[#7dd3fc] underline-offset-4 transition-colors hover:text-[#bae6fd] hover:underline" href="https://linkedin.com/in/alfin-jaison" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a className="text-[#7dd3fc] underline-offset-4 transition-colors hover:text-[#bae6fd] hover:underline" href="https://github.com/AlfinJaison/AlfinJaison.github.io/blob/master/Alfin-CV.pdf" target="_blank" rel="noreferrer">
              CV
            </a>
          </nav>
        </div>
      </header>

      <div className="mx-auto mb-8 max-w-7xl px-10 lg:pl-20">
        <h2 className="w-fit border-b-2 border-[#67d4ff] pb-3 text-2xl font-semibold text-[#eef6ff] sm:text-3xl">
          Projects
        </h2>
      </div>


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
