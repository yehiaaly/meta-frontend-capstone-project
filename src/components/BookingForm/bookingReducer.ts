import { fetchAPI } from "../../utils/api";

export const updateTimes = (
  state: string[],
  action: { type: string; date: string },
) => {
  switch (action.type) {
    case "UPDATE_TIMES":
      return fetchAPI(new Date(action.date));
    default:
      return state;
  }
};

export const initializeTimes = () => {
  return fetchAPI(new Date());
};
