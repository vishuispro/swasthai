import { describe, expect, it } from "vitest";
import {
  calculateBMI,
  calculateBMR,
  calculateTDEE,
  calculateMacronutrients,
  calculateWaterTarget,
  calculateFullHealthMetrics,
} from "../index";
import { HealthProfileInput } from "@/types";

describe("Deterministic Health Calculation Engine", () => {
  describe("calculateBMI", () => {
    it("should correctly compute BMI and category for normal weight", () => {
      const result = calculateBMI(70, 175);
      expect(result.bmi).toBe(22.9);
      expect(result.category).toBe("Normal weight");
    });

    it("should correctly classify obesity", () => {
      const result = calculateBMI(95, 170);
      expect(result.bmi).toBe(32.9);
      expect(result.category).toBe("Obesity");
    });

    it("should throw error for non-positive inputs", () => {
      expect(() => calculateBMI(-70, 175)).toThrow();
      expect(() => calculateBMI(70, 0)).toThrow();
    });
  });

  describe("calculateBMR", () => {
    it("should compute accurate BMR for males using Mifflin-St Jeor equation", () => {
      // (10*70) + (6.25*175) - (5*25) + 5 = 700 + 1093.75 - 125 + 5 = 1673.75 -> 1674
      const bmr = calculateBMR(70, 175, 25, "MALE");
      expect(bmr).toBe(1674);
    });

    it("should compute accurate BMR for females using Mifflin-St Jeor equation", () => {
      // (10*60) + (6.25*160) - (5*25) - 161 = 600 + 1000 - 125 - 161 = 1314
      const bmr = calculateBMR(60, 160, 25, "FEMALE");
      expect(bmr).toBe(1314);
    });
  });

  describe("calculateTDEE", () => {
    it("should scale BMR accurately by activity multiplier", () => {
      const bmr = 1674;
      const tdeeSedentary = calculateTDEE(bmr, "SEDENTARY"); // 1.2
      expect(tdeeSedentary).toBe(2009);

      const tdeeModerate = calculateTDEE(bmr, "MODERATELY_ACTIVE"); // 1.55
      expect(tdeeModerate).toBe(2595);
    });
  });

  describe("calculateMacronutrients", () => {
    it("should adjust target calories and macros for weight loss goal", () => {
      const tdee = 2500;
      const macros = calculateMacronutrients(tdee, "WEIGHT_LOSS");
      expect(macros.targetCalories).toBe(2000); // 2500 - 500
      expect(macros.targetProteinG).toBeGreaterThan(0);
      expect(macros.targetCarbsG).toBeGreaterThan(0);
      expect(macros.targetFatG).toBeGreaterThan(0);
    });

    it("should adjust target calories for muscle gain goal", () => {
      const tdee = 2500;
      const macros = calculateMacronutrients(tdee, "MUSCLE_GAIN");
      expect(macros.targetCalories).toBe(2850); // 2500 + 350
    });
  });

  describe("calculateWaterTarget", () => {
    it("should compute daily recommended water intake within healthy boundaries", () => {
      const water = calculateWaterTarget(70, "MODERATELY_ACTIVE", 45);
      // 70 * 35 = 2450 + 500 workout = 2950 ml
      expect(water).toBe(2950);
    });

    it("should clamp extreme values between 2000ml and 4500ml", () => {
      const minWater = calculateWaterTarget(40, "SEDENTARY", 0);
      expect(minWater).toBe(2000);

      const maxWater = calculateWaterTarget(140, "VERY_ACTIVE", 120);
      expect(maxWater).toBe(4500);
    });
  });

  describe("calculateFullHealthMetrics", () => {
    it("should generate comprehensive health metrics object", () => {
      const mockProfile: HealthProfileInput = {
        name: "Test User",
        age: 28,
        gender: "MALE",
        heightCm: 178,
        weightKg: 75,
        activityLevel: "MODERATELY_ACTIVE",
        fitnessGoal: "WEIGHT_LOSS",
        foodPreference: "VEGETARIAN",
        allergies: "None",
        dietaryRestrictions: "None",
        sleepScheduleHours: 8.0,
        dailyRoutine: "Standard",
        workoutExperience: "INTERMEDIATE",
        availableWorkoutMins: 45,
        existingHealthConditions: "None",
        currentMedications: "None",
        lifestyleInfo: "Active desk job",
        stressLevel: "MODERATE",
        typicalDailyActivity: "Walking & Desk",
        screenTimeHours: 6,
      };

      const metrics = calculateFullHealthMetrics(mockProfile);
      expect(metrics.bmi).toBe(23.7);
      expect(metrics.bmiCategory).toBe("Normal weight");
      expect(metrics.bmr).toBeGreaterThan(1600);
      expect(metrics.tdee).toBeGreaterThan(2000);
      expect(metrics.targetWaterMl).toBeGreaterThanOrEqual(2500);
      expect(metrics.targetCalories).toBeGreaterThan(1500);
    });
  });
});
