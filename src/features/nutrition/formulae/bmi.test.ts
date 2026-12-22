import { getFormattedBMI, type UserMeasurements } from "./bmi";

const userMeasurements: UserMeasurements = {
  heightInCm: 180,
  weightInKg: 80,
};

describe("BMI - Body Mass Index - ", () => {
  it("should calculate the BMI correctly", () => {
    const result = getFormattedBMI(
      userMeasurements.heightInCm,
      userMeasurements.weightInKg,
    );

    expect(result).toEqual(24.69);
  });
});
