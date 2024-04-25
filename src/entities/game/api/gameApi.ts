const apiUrl = import.meta.env.BASE_URL;

export const fetchQuestionDataApi = async (
  roomId: string | null,
  questionId: string | null
) => {
  return fetch(`${apiUrl}/api/rooms/${roomId}/game/question/${questionId}`, {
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
export const fetchFirstQestion = async (uuid: string | null) => {
  return fetch(`${apiUrl}/api/rooms/${uuid}/game/start`, {
    method: "POST",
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

export const fecthRulesData = async () => {
  return fetch("src/entities/rules/mocks/data.json").then((response) =>
    response.json()
  );
};

export const postAnswer = async (
  roomId: string,
  questionId: string,
  answerId: string
) => {
  const data = {
    answerId: answerId,
  };

  return fetch(
    `${apiUrl}/api/rooms/${roomId}/game/question/${questionId}/answer`,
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
