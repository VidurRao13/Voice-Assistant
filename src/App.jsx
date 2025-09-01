import React, { useContext } from 'react'
import './App.css'
import va from './assets/ai.png'
import { CiMicrophoneOn } from "react-icons/ci";
import { datacontext } from './context/UserContext';
import speakImg from './assets/speak.gif' 
import aiGif from './assets/aiVoice.gif'

function App() {
  let { recognition, speaking, setSpeaking, prompt, response, setPrompt, setResponse } = useContext(datacontext)

  return (
    <div className='main'>
      <img src={va} alt="" id='friday' />

      <span>I'm Friday, Your Voice Assistant</span>

      {!speaking ? <button onClick={() => {
        setPrompt("Listening...")
        setSpeaking(true)
        setResponse(false)
        recognition.start()
      }}>Click Here <CiMicrophoneOn /> </button>
        :
        <div className='response'>
          {!response ? 
          <img src={speakImg} alt="" id='speak'/> 
          : 
          <img src={aiGif} alt="" id='aiGif'/>
          }
          <p>{prompt}</p>
        </div>
      }

    </div>
  )
}

export default App