import { ActivityLevel, CalculatedHealthMetrics, FitnessGoal, Gender, HealthProfileInput } from "@/types";

/**
 * Calculates Body Mass Index (BMI) and returns numerical value & standard classification.
 */
export function calculateBMI(weightKg: number, heightCm: number): { bmi: number; category: string } {
  if (heightCm <= 0 || weightKg <= 0) {
    throw new Error("Height and weight must be positive numbers");
  }
  const heightM = heightCm / 100;
  const bmi = Number((weightKg / (heightM * heightM)).toFixed(1));

  let category = "Normal weight";
  if (bmi < 18.5) category = "Underweight";
  else if (bmi >= 18.5 && bmi <= 24.9) category = "Normal weight";
  else if (bmi >= 25.0 && bmi <= 29.9) category = "Overweight";
  else category = "Obesity";

  return { bmi, category };
}

/**
 * Calculates Basal Metabolic Rate (BMR) using Mifflin-St Jeor Equation.
 */
export function calculateBMR(weightKg: number, heightCm: number, age: number, gender: Gender): number {
  if (weightKg <= 0 || heightCm <= 0 || age <= 0) {
    throw new Error("Invalid parameters for BMR calculation");
  }

  // Base equation: (10 * weight) + (6.25 * height) - (5 * age)
  const baseBMR = (10 * weightKg) + (6.25 * heightCm) - (5 * age);

  if (gender === "MALE") {
    return Math.round(baseBMR + 5);
  } else if (gender === "FEMALE") {
    return Math.round(baseBMR - 161);
  } else {
    // Neutral average adjustment
    return Math.round(baseBMR - 78);
  }
}

/**
 * Calculates Total Daily Energy Expenditure (TDEE) based on activity multiplier.
 */
export function calculateTDEE(bmr: number, activityLevel: ActivityLevel): number {
  const multipliers: Record<ActivityLevel, number> = {
    SEDENTARY: 1.2,
    LIGHTLY_ACTIVE: 1.375,
    MODERATELY_ACTIVE: 1.55,
    VERY_ACTIVE: 1.725,
    EXTRA_ACTIVE: 1.9,
  };

  const multiplier = multipliers[activityLevel] || 1.2;
  return Math.round(bmr * multiplier);
}

/**
 * Calculates macronutrient target breakdown based on fitness goals.
 */
export function calculateMacronutrients(
  tdee: number,
  goal: FitnessGoal
): { targetCalories: number; targetProteinG: number; targetCarbsG: number; targetFatG: number } {
  let targetCalories = tdee;

  switch (goal) {
    case "WEIGHT_LOSS":
      targetCalories = Math.max(1200, tdee - 500);
      break;
    case "MUSCLE_GAIN":
      targetCalories = tdee + 350;
      break;
    case "ENDURANCE":
      targetCalories = tdee + 200;
      break;
    case "MAINTENANCE":
    case "GENERAL_WELLNESS":
    default:
      targetCalories = tdee;
      break;
  }

  // Macros percentages according to goal
  let proteinRatio = 0.25;
  let carbsRatio = 0.50;
  let fatRatio = 0.25;

  if (goal === "WEIGHT_LOSS") {
    proteinRatio = 0.35;
    carbsRatio = 0.35;
    fatRatio = 0.30;
  } else if (goal === "MUSCLE_GAIN") {
    proteinRatio = 0.30;
    carbsRatio = 0.50;
    fatRatio = 0.20;
  } else if (goal === "ENDURANCE") {
    proteinRatio = 0.20;
    carbsRatio = 0.60;
    fatRatio = 0.20;
  }

  // 1g Protein = 4 kcal, 1g Carbs = 4 kcal, 1g Fat = 9 kcal
  const targetProteinG = Math.round((targetCalories * proteinRatio) / 4);
  const targetCarbsG = Math.round((targetCalories * carbsRatio) / 4);
  const targetFatG = Math.round((targetCalories * fatRatio) / 9);

  return {
    targetCalories,
    targetProteinG,
    targetCarbsG,
    targetFatG,
  };
}

/**
 * Calculates daily recommended water target in milliliters based on body weight & workout duration.
 */
export function calculateWaterTarget(
  weightKg: number,
  activityLevel: ActivityLevel,
  workoutMins: number = 45
): number {
  // Base hydration: 35 ml per kg body weight
  let baseWaterMl = weightKg * 35;

  // Add workout fluid replacement (~500ml per 45 mins workout)
  const workoutAddonMl = (workoutMins / 45) * 500;
  baseWaterMl += workoutAddonMl;

  if (activityLevel === "VERY_ACTIVE" || activityLevel === "EXTRA_ACTIVE") {
    baseWaterMl += 300;
  }

  // Clamp between 2000 ml (2L) and 4500 ml (4.5L)
  const finalWaterMl = Math.min(4500, Math.max(2000, baseWaterMl));
  return Math.round(finalWaterMl);
}

/**
 * Main deterministic function combining all profile metric calculations.
 */
export function calculateFullHealthMetrics(profile: HealthProfileInput): CalculatedHealthMetrics {
  const { bmi, category } = calculateBMI(profile.weightKg, profile.heightCm);
  const bmr = calculateBMR(profile.weightKg, profile.heightCm, profile.age, profile.gender);
  const tdee = calculateTDEE(bmr, profile.activityLevel);
  const macros = calculateMacronutrients(tdee, profile.fitnessGoal);
  const targetWaterMl = calculateWaterTarget(
    profile.weightKg,
    profile.activityLevel,
    profile.availableWorkoutMins
  );

  return {
    bmi,
    bmiCategory: category,
    bmr,
    tdee,
    targetWaterMl,
    targetCalories: macros.targetCalories,
    targetProteinG: macros.targetProteinG,
    targetCarbsG: macros.targetCarbsG,
    targetFatG: macros.targetFatG,
  };
}
