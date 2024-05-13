import { BrowserRouter, Route, Routes } from "react-router-dom";

import GameFinish from "./pages/game-finish/GameFinish";
import GameProcess from "./pages/game-process/GameProcess";
import GameRules from "./pages/game-rules/GameRules";
import Layout from "./shared/ui/layout/Layout";
import CreateRoomCard from "./widget/create-room-card/CreateRoomCard";
import RoomsCard from "./widget/rooms-card/RoomsCard";
import SignInCard from "./widget/sign-in-card/SignInCard";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/rules" element={<GameRules />} />
          <Route path="/create" element={<CreateRoomCard />} />
          <Route path="/" element={<RoomsCard />} />
          <Route path="/game" element={<GameProcess />} />
          <Route path="/finish" element={<GameFinish />} />
          <Route path="/signin" element={<SignInCard></SignInCard>} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
