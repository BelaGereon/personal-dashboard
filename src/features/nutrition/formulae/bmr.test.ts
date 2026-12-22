import { getFormattedBMR } from "./bmr";

describe("Formulae - ", () => {
  describe("BMR - Basal Metabolic Rate - ", () => {
    it.each([
      {
        description: "average male",
        gender: "male",
        weight: 80,
        height: 180,
        age: 30,
        expected: 1780,
      },
      {
        description: "average female",
        gender: "female",
        weight: 65,
        height: 165,
        age: 30,
        expected: 1370,
      },
      {
        description: "young male",
        gender: "male",
        weight: 70,
        height: 175,
        age: 20,
        expected: 1699,
      },
      {
        description: "older female",
        gender: "female",
        weight: 60,
        height: 160,
        age: 65,
        expected: 1114,
      },
      {
        description: "heavy male",
        gender: "male",
        weight: 120,
        height: 190,
        age: 40,
        expected: 2193,
      },
      {
        description: "light female",
        gender: "female",
        weight: 45,
        height: 155,
        age: 25,
        expected: 1133,
      },
    ] as const)(
      "should correctly calculate BMR for $description",
      ({ gender, age, height, weight, expected }) => {
        const result = getFormattedBMR({ gender, age, height, weight });

        expect(result).toBeCloseTo(expected, 2);
      },
    );
  });
});
