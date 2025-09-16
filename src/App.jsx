import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  return (
    <div className="maincontainer">
      <div className="headermain">
        <div className="headerleft"></div>
        <div className="headercenter">
          <div className="headercenter1"></div>
          <div className="headercenter2"></div>
        </div>
        <div className="headerright"></div>
      </div>
      <div className="contentmain">
        <div className="leftcontainer"></div>
        <div className="rightcontainer">
          <div className="rightcontainer1"></div>
          <div className="rightcontainer2"></div>
        </div>
      </div>
      <div className="footermain">
        <div className="footerleft"></div>
        <div className="footercenter">
          <div className="footercenter1"></div>
          <div className="footercenter2"></div>
        </div>
        <div className="footerright"></div>
      </div>
    </div>
  );
}

export default App;