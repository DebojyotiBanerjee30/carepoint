import { API_BASE_URL } from "./apiConfig";

const get = async <T>(url: string): Promise<T> => {
  const response = await fetch(`${API_BASE_URL}${url}`);

  if (!response.ok) {
    throw new Error("API request failed with status: " + response.status);
  }

  const data = await response.json();

  return data as T;
};

export default get;
