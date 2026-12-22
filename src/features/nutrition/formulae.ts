export interface UserMeasurements {
  heightInCm: number;
  weightInKg: number;
}

const calcBMI = (heightInCm: number, weightInKg: number) => {
  return weightInKg / (heightInCm / 100) ** 2;
};

export function getBMI(heightInCm: number, weightInKg: number) {
  return Number.parseFloat(calcBMI(heightInCm, weightInKg).toFixed(2));
}

type BMRInput = {
  gender: "female" | "male";
  weight: number;
  height: number;
  age: number;
};

const calcBMR = (input: BMRInput) => {
  const { gender, age, height, weight } = input;

  const genderConstant = gender === "male" ? 5 : -161;

  return 10 * weight + 6.25 * height - 5 * age + genderConstant;
};

export function getBMR(input: BMRInput) {
  return Math.round(calcBMR(input));
}
