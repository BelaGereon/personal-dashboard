type BMRInput = {
  gender: "female" | "male";
  weight: number;
  height: number;
  age: number;
  bodyFatPerc?: number;
};

const calcBMR = (input: BMRInput) => {
  const { gender, age, height, weight, bodyFatPerc } = input;

  const genderConstant = gender === "male" ? 5 : -161;

  if (bodyFatPerc) {
    return 370 + 21.6 * (1 - bodyFatPerc / 100) * weight;
  }

  return 10 * weight + 6.25 * height - 5 * age + genderConstant;
};

export function getFormattedBMR(input: BMRInput) {
  return Math.round(calcBMR(input));
}
