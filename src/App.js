// import logo from './logo.svg';
// import './App.css';
import Video1 from './videos/ReactGridDashboardVideo.mp4'
import Video2 from './videos/ReactNativeAppVideo.mp4'
import Video3 from './videos/GraphicsBuilderVideo.mp4'
import CV from './documents/Alfin_CV.pdf'

function App() {
  return (
    <div className="overflow-auto pb-28 w-full min-h-screen bg-gradient-to-r from-slate-800 to-slate-600 ">

      <div className="container mx-auto max-w-lg mt-28 px-10">

        <p className=" text-slate-300 mb-2">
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
        href={CV} download="Alfin CV.pdf">Download CV</a>



      <p className=' mt-28 mx-10 w-max text-slate-300 text-2xl border-b-2 border-gray-600 '>
        My Works
      </p>

      {/* ROW 1  =====================================================*/}
      <div className=" w-full columns-1 lg:columns-2 mt-16 px-10">

        <div className='py-8 mx-auto max-w-max overflow-hidden'>

          <p className=" text-slate-300 text-lg">
            React Grid Dashboard
          </p>

          <video key={'video1'} className='my-4' width="540" controls preload="metadata" muted>
            <source src={Video1} type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          <p className=" text-slate-300 max-w-lg text-justify">
            React application using react-grid-layout library to create a customizable Dashboard.
            Widgets can be created, deleted, moved and resized by the user.
            Demo available on CodeSandbox.
          </p>

          <br />

          <a target='_blank' href='https://codesandbox.io/s/react-grid-dashboard-zhfsq'
            className='text-slate-300 mr-4 text-blue-500'>
            CodeSandbox
          </a>

        </div>

        <div className='py-8 mx-auto max-w-max overflow-hidden'>

          <p className=" text-slate-300 text-lg">
            Bt Xpress Mobile App
          </p>

          <video key={'video2'} className='my-4' width="540" controls preload="metadata" muted>
            <source src={Video2} type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          <p className=" text-slate-300 max-w-lg">
            React Native was used to create mobile application for both IOS and Android platforms.
            BMS application used by Facility managers to monitor equipments and get an overview of the facility.
            App was published on App store and Play Store.
          </p>

          <br />

          <a target='_blank' href='https://apps.apple.com/za/app/bt-xpress-mobile/id1635104413'
            className='text-slate-300 mr-4 text-blue-500'>
            Apple App store
          </a>

          <a target='_blank' href='https://play.google.com/store/apps/details?id=com.adeptus.btxpressmobile'
            className='text-slate-300 text-blue-500'>
            Google Play store
          </a>


        </div>

      </div>


      {/* ROW 2  =====================================================*/}
      <div className=" w-full columns-1 lg:columns-2 px-10">

        <div className='py-8 mx-auto max-w-max overflow-hidden'>

          <p className=" text-slate-300 text-lg">
            Graphics Builder
          </p>

          <video key={'video3'} className='my-4' width="540" controls preload="metadata" muted>
            <source src={Video3} type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          <p className=" text-slate-300 max-w-lg">
            Graphics builder is a core component of the BMS web application project.
            The purpose of this component is to allow the user to create and view 
            an interactive graphical layout of the equipment.
          </p>


        </div>

       



      </div>


      {/* <div class=" absolute top-1 left-16 container mx-auto bg-slate-800/40  w-28 h-28 backdrop-blur-sm">

      </div> */}

    </div>
  );
}

export default App;
