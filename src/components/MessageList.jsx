import React from 'react';

const MessageList = ({ messages }) => {
    if (!messages || messages.length === 0) {
        return <div>No messages to display.</div>;
    }

    return (
        <ul>
            {messages.map((msg, idx) => (
                <li key={idx}>{msg}</li>
            ))}
        </ul>
    );
};

export default MessageList;