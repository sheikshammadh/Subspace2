import React from "react";
import { ApolloProvider } from "@apollo/client";
import { apolloClient } from "./apollo/client";
import { AuthProvider } from "./auth/AuthProvider";
import Navbar from "./components/Navbar";
import SignInUp from "./components/SignInUp";
import ChatList from "./components/chatList";
import ChatView from "./components/chatView";
import MessageInput from "./components/MessageInput";

function App() {
  return (
    <ApolloProvider client={apolloClient}>
      <AuthProvider>
        <Navbar />
        <SignInUp />
        <ChatList />
        <ChatView />
        <MessageInput />
      </AuthProvider>
    </ApolloProvider>
  );
}

export default App;