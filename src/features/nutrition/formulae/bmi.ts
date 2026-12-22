export interface UserMeasurements {
  heightInCm: number;
  weightInKg: number;
}

const calcBMI = (heightInCm: number, weightInKg: number) => {
  return weightInKg / (heightInCm / 100) ** 2;
};

export function getFormattedBMI(heightInCm: number, weightInKg: number) {
  return Number.parseFloat(calcBMI(heightInCm, weightInKg).toFixed(2));
}
