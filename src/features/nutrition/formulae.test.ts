import { getBMI } from "./formulae";

describe("BMI calculation - ", () => {
  it("should calculate the BMI correctly", () => {
    const heightCm = 180;
    const weightKg = 80;

    const result = getBMI(heightCm, weightKg);

    expect(result).toEqual(24.69);
  });
});
