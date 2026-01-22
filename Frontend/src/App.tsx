import { useEffect, useRef, useState } from "react";
import "./App.css";

function App() {
  const [messages, setMessages] = useState(["hi there", "hello"]);
  const wsRef = useRef();

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8080");
    ws.onmessage = (evt) => {
      setMessages((m) => [...m, evt.data]);
    };
    wsRef.current = ws;

    ws.onopen = () => {
      ws.send(
        JSON.stringify({
          type: "join",
          payload: {
            roomId: "red",
          },
        }),
      );
    };
  }, []);

  return (
    <div className="h-screen bg-gray-800 flex flex-col">
      <div className="h-[90vh] text-white mt-8 p-4">
        {messages.map((message) => (
          <div className="m-8">
            <span className="bg-white p-2 text-black rounded">{message}</span>
          </div>
        ))}
      </div>
      <div className="w-full flex p-4 gap-2 ">
        <input id="msg" type="text" className="flex-1 p-4 rounded-2xl bg-blue-50" />
        <button
          onClick={() => {
            let msg = document.querySelector("#msg")?.value;
            wsRef.current.send(
              JSON.stringify({
                type: "chat",
                payload: {
                  message: msg,
                },
              }),
            );
          }}
          className="bg-blue-400 text-white p-4 rounded-xl cursor-pointer"
        >
          send message
        </button>
      </div>
    </div>
  );
}

export default App;
