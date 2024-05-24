import { initReactI18next } from "react-i18next";
import i18n from "i18next";

const resources = {
  en: {
    translation: {
      "Create room": "Create rooooom",
      "Room name": "Room name",
      Continue: "Continue",
      score_text: "Score: {{score}} points",
      "Game finished": "Game finished",
      "Game Rules": "Game Rules",
      Start: "Start",
      question_title: "Question {{questionNumber}}",
      points_text: "Points: {{score}}",
      "Game rooms": "Game rooms",
      "Sign in": "Sign in",
      "Don’t have an account yet?": "Don’t have an account yet?",
      "Register instead": "Register instead",
      Registration: "Registration",
      "Already have an account?": "Already have an account?",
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
