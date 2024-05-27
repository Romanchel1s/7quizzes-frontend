export const get = async (url: string) => {
  const token = localStorage.getItem("token");
  if (!token) {
    throw new Error("Токен не найден в localStorage");
  }
  return fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Network response was not ok: ${response.statusText}`);
      }
      return response.json();
    })
    .catch((error) => {
      console.error("Error:", error);
      throw error;
    });
};

export const post = async (url: string, data: unknown) => {
  const token = localStorage.getItem("token");
  if (!token) {
    throw new Error("Токен не найден в localStoragа");
  }
  return fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Network response was not ok: ${response.statusText}`);
      }
      return response.json();
    })
    .catch((error) => {
      console.error("Error:", error);
      throw error;
    });
};

export const postWithoutToken = async (url: string, data: unknown) => {
  return fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  }).then((response) => {
    if (!response.ok) {
      throw new Error(`${response.status}`);
    }
    return response.json();
  });
};

export const postWithoutResponse = async (url: string, data: unknown) => {
  return fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  }).then((response) => {
    if (!response.ok) {
      throw new Error(`${response.status}`);
    }
  });
};

export const postWithTokenAndWithoutResponse = async (
  url: string,
  data: unknown
) => {
  const token = localStorage.getItem("token");
  if (!token) {
    throw new Error("Токен не найден в localStoragа");
  }
  return fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  }).then((response) => {
    if (!response.ok) {
      throw new Error(`${response.status}`);
    }
  });
};
