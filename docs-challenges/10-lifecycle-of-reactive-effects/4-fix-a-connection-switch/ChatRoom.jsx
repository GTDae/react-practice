import { useEffect } from 'react';

export default function ChatRoom({ roomId, createConnection }) {
  useEffect(() => {
    const connection = createConnection(roomId);
    connection.connect();
    return () => connection.disconnect();
    // createConnection is a prop, so it can change. Leaving it out meant the
    // checkbox did nothing until the room changed as well.
  }, [roomId, createConnection]);

  return <h1>Welcome to the {roomId} room!</h1>;
}
