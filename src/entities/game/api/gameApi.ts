const url = import.meta.env.VITE_URL;

export const fetchQuestionDataApi = async (
  roomId: string | null,
  questionId: string | null
) => {
  return fetch(`${url}/api/rooms/${roomId}/game/question/${questionId}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  }).then((response) => {
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    return response.json();
  });
};
export const fetchFirstQestion = async (
  uuid: string | null,
  playerId: string
) => {
  const data = {
    playerId: playerId,
  };

  return fetch(`${url}/api/rooms/${uuid}/game/start`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  }).then((response) => {
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    return response.json();
  });
};

export const postAnswer = async (
  roomId: string,
  questionId: string,
  answerId: string,
  playerId: string
) => {
  const data = {
    answerId: answerId,
    playerId: playerId,
  };
  return fetch(
    `${url}/api/rooms/${roomId}/game/question/${questionId}/answer`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }
  ).then((response) => {
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    return response.json();
  });
};
