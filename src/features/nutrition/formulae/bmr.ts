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

export function getFormattedBMR(input: BMRInput) {
  return Math.round(calcBMR(input));
}
