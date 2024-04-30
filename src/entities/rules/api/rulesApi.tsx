export const fecthRulesData = async () => {
  return fetch("src/entities/rules/mocks/data.json").then((response) =>
    response.json()
  );
};
