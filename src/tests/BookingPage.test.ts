import {
  initializeTimes,
  updateTimes,
} from "../components/BookingForm/bookingReducer";
import { fetchAPI } from "../utils/api";

describe("Second Unit Test", () => {
  test("initializeTimes returns the correct expected value", () => {
    expect(initializeTimes()).toEqual(fetchAPI(new Date()));
  });

  test("updateTimes returns the correct times for a specific date", () => {
    const state = ["09:00", "10:00", "11:00"];
    const testDate = "2023-05-15";
    const action = { type: "UPDATE_TIMES", date: testDate };

    const expectedState = fetchAPI(new Date(testDate));

    const newState = updateTimes(state, action);
    expect(newState).toEqual(expectedState);
  });
});
