const url = import.meta.env.VITE_URL;

export const fetchRooms = async () => {
  return fetch(`${url}/api/rooms`, {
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

export const createRoom = async (playerId: string, roomName: string) => {
  const requestBody = {
    playerId: playerId,
    roomName: roomName,
  };

  return fetch(`${url}/api/rooms`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(requestBody),
  }).then((response) => {
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    return response.json();
  });
};
