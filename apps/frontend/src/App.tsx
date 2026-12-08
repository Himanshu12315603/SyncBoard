import { APITester } from "./APITester";
import "./index.css";

import logo from "./logo.svg";
import reactLogo from "./react.svg";

import {BrowserRouter, Route, Routes, useParams} from "react-router";


export function App() {
  return (
    <div className="app">
      <BrowserRouter>
        <Routes>
          <Route path="/board/:boardId" element={<Board />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}


function Board() {

  const { boardId } = useParams();
  const ws = new WebSocket("ws://localhost:3002");

  
  return <div>
    You are on {boardId}

  </div>
}

export default App;
