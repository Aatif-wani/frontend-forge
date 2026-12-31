import { ChatMessage } from './ChatMessage';
import { useAutoScroll } from './AutoScroll';
import './ChatMessages.css';



function ChatMessages({ chatMessages }) {

    const chatMessageRef = useAutoScroll([chatMessages]);

    return (
        <div
        className="chat-messages-container"
        ref={chatMessageRef}
        >

        {chatMessages.length === 0 ? (

            <div className="welcome-message">
            Welcome to the chatbot project!
            Send a message using the textbox below.
            </div>

        ) : (

            chatMessages.map((chatMessage) => {

            return (
                <ChatMessage
                message={chatMessage.message}
                sender={chatMessage.sender}
                time={chatMessage.time}
                key={chatMessage.id}
                />
            );

            })

        )}

        </div>
    );
}
export default ChatMessages;
