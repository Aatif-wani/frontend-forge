import { useState } from 'react'
import { Chatbot } from 'supersimpledev';
import LoadingImage from '../assets/loading-spinner.gif';
import './ChatInput.css';
import dayjs from 'dayjs';



export function ChatInput({ chatMessages, setChatMessages }) {

  const [inputText, setInputText] =  useState('');
  const [isLoading, setIsLoading] =  useState(false);

  function saveInputText(event) {
    setInputText(event.target.value);
  }

  async function sendMessage() {

    if (isLoading || !inputText.trim()) {
      return;
    }

    const messageText = inputText;

    const newChatMessages = [
      ...chatMessages,
      {
        message: messageText,
        sender: 'user',
        id: crypto.randomUUID(),
        time: dayjs().valueOf()
      }
    ];

    setIsLoading(true);
    setInputText('');

    // Display loading message

    setChatMessages([
      ...newChatMessages,
      {
        message: <img src={LoadingImage} className="loading-spinner" />,
        sender: 'robot',
        id: crypto.randomUUID(),

      }
    ]);

    // Get chatbot response

    const response = await Chatbot.getResponseAsync(messageText);

    setChatMessages([
      ...newChatMessages,
      {
        message: response,
        sender: 'robot',
        id: crypto.randomUUID(),
        time: dayjs().valueOf()

      }
    ]);

    setIsLoading(false);
  }
  function clearMessage(){
    setInputText('');
  }

  // Enter and Escape functionality

  function EnterFun(event) {

    if (event.key === 'Enter') {
      sendMessage();
    }

    if (event.key === 'Escape') {
      setInputText('');
    }
  }

  return (
    <div className="chat-input-container">

      <input
        placeholder="Send a message to Chatbot"
        size="30"
        onChange={saveInputText}
        value={inputText}
        onKeyDown={EnterFun}
        className="chat-input"
      />

      <button
        onClick={sendMessage}
        className="send-button"
      >
        Send
      </button>
      <button
      onClick={clearMessage}
      className="clear-button"
      >
        Clear
      </button>

    </div>
  );
}