const url = import.meta.env.VITE_URL;

export const fecthRulesData = async () => {
  return fetch(`${url}/api/rules`, {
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
