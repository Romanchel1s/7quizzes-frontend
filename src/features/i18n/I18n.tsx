import { initReactI18next } from "react-i18next";
import i18n from "i18next";

const resources = {
  en: {
    translation: {
      create_room: "Create room",
      room_name: "Room name",
      continue: "Continue",
      score_text: "Score: {{score}} points",
      game_finish: "Game finished",
      game_rules: "Game Rules",
      Start: "Start",
      question_title: "Question {{questionNumber}}",
      points_text: "Points: {{score}}",
      game_rooms: "Game rooms",
      sign_in: "Sign in",
      dont_have_account: "Don’t have an account yet?",
      reg_instead: "Register instead",
      Registration: "Registration",
      have_account: "Already have an account?",
      loading: "Loading...",
      join: "You can join any room or",
      create: "create",
      own_room: "your own room",
      name: "Name",
      email: "Email",
      answer: "Answer",
      password: "Password",
      play_again: "Play again",
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "en",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
