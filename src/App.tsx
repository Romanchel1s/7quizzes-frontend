import { BrowserRouter, Route, Routes } from "react-router-dom";

import ProtectedRoute from "./features/protected-route/ProtectedRoute";
import PublicRoute from "./features/public-route/PublicRoute";
import GameFinish from "./pages/game-finish/GameFinish";
import GameProcess from "./pages/game-process/GameProcess";
import GameRules from "./pages/game-rules/GameRules";
import Layout from "./shared/ui/layout/Layout";
import CreateRoomCard from "./widget/create-room-card/CreateRoomCard";
import RoomsCard from "./widget/rooms-card/RoomsCard";
import SignInCard from "./widget/sign-in-card/SignInCard";
import SignUpCard from "./widget/sign-up-card/SignUpCard";

import "./App.css";

import "./features/i18n/I18n";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route
            path="/signup"
            element={<PublicRoute element={<SignUpCard />} />}
          />

          <Route
            path="/signin"
            element={<PublicRoute element={<SignInCard />} />}
          />
          <Route
            path="/rules"
            element={<ProtectedRoute element={<GameRules />} />}
          />
          <Route
            path="/create"
            element={<ProtectedRoute element={<CreateRoomCard />} />}
          />
          <Route
            path="/"
            element={<ProtectedRoute element={<RoomsCard />} />}
          />
          <Route
            path="/game"
            element={<ProtectedRoute element={<GameProcess />} />}
          />
          <Route
            path="/finish"
            element={<ProtectedRoute element={<GameFinish />} />}
          />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
