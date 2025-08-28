import { get } from "src/shared/api/fetcher";

const url = import.meta.env.VITE_URL;

export const fecthRulesData = async () => {
  return get(`${url}/api/rules`);
};
