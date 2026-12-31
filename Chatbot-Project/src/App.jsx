import { useState , useEffect} from 'react'
import { ChatInput } from './components/ChatInput';
import ChatMessages  from './components/ChatMessages';
import { Chatbot } from 'supersimpledev';
 

import './App.css'
 
function App() {
  const messageToChatBot = {
    'what is my age' : 'your are 20 years old'

  };
   
        const [chatMessages, setChatMessages] = useState(() =>{
          return JSON.parse(localStorage.getItem('messages')) || [];
         });
         useEffect(()=>{
          Chatbot.addResponses(messageToChatBot)
          },[])
          useEffect(()=>{
              localStorage.setItem('messages',JSON.stringify(chatMessages) || '')
          },[chatMessages])

        return (
          <div className="app-container">

            <ChatMessages
              chatMessages={chatMessages}
            />


            <ChatInput
              chatMessages={chatMessages}
              setChatMessages={setChatMessages}
            />
 

          </div>
        );
      }
      


export default App
