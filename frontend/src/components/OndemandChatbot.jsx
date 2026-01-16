import React from 'react'
import { OnDemandChatBot } from "ondemand-react-chat-bot";

const AppChat = () => {
  const contextVariables = [
    { key: "name", value: "John Deo" },
    { key: "email", value: "example@gmail.com" },
  ];

  return (
    <OnDemandChatBot
      apiKey={import.meta.env.VITE_CHAT_API_KEY}
      botId={import.meta.env.VITE_BOT_ID}
      responseMode="sync"
      contextVariables={contextVariables}
    />
  );
};

export default AppChat;