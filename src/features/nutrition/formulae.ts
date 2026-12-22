const calcBMI = (heightInCm: number, weightInKg: number) => {
  return weightInKg / (heightInCm / 100) ** 2;
};

export function getBMI(heightInCm: number, weightInKg: number) {
  return Number.parseFloat(calcBMI(heightInCm, weightInKg).toFixed(2));
}
