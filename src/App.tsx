import { useSelector } from "react-redux";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import { RootState } from "./app/store";
import GameFinish from "./pages/game-finish/GameFinish";
import GameProcess from "./pages/game-process/GameProcess";
import GameRules from "./pages/game-rules/GameRules";
import Layout from "./shared/ui/layout/Layout";
import CreateRoomCard from "./widget/create-room-card/CreateRoomCard";
import RoomsCard from "./widget/rooms-card/RoomsCard";
import SignInCard from "./widget/sign-in-card/SignInCard";
import SignUpCard from "./widget/sign-up-card/SignUpCard";

import "./App.css";

function App() {
  const isAuthorized = useSelector(
    (state: RootState) => state.userReducer.authorized
  );

  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route
            path="/rules"
            element={isAuthorized ? <GameRules /> : <SignInCard />}
          />
          <Route
            path="/create"
            element={isAuthorized ? <CreateRoomCard /> : <SignInCard />}
          />
          <Route
            path="/"
            element={isAuthorized ? <RoomsCard /> : <SignInCard />}
          />
          <Route
            path="/game"
            element={isAuthorized ? <GameProcess /> : <SignInCard />}
          />
          <Route
            path="/finish"
            element={isAuthorized ? <GameFinish /> : <SignInCard />}
          />
          <Route
            path="/signin"
            element={isAuthorized ? <RoomsCard /> : <SignInCard />}
          />
          <Route
            path="/signup"
            element={isAuthorized ? <RoomsCard /> : <SignUpCard />}
          />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
