import { BrowserRouter, Route, Routes } from "react-router-dom";

import GameFinish from "./pages/game-finish/GameFinish";
import GameProcess from "./pages/game-process/GameProcess";
import GameRules from "./pages/game-rules/GameRules";
import Layout from "./shared/ui/layout/Layout";
import SignInCard from "./widget/sign-in-card/SignInCard";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<GameProcess />} />
          <Route path="/rules" element={<GameRules />} />
          <Route path="/finish" element={<GameFinish />} />
          <Route path="/signin" element={<SignInCard></SignInCard>} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
