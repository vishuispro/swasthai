import { z } from "zod";

// ==========================================
// PHASE 1: AUTHENTICATION & PRIVACY TYPES
// ==========================================

export const signupSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name cannot exceed 100 characters")
    .trim(),
  email: z
    .string()
    .email("Invalid email address")
    .toLowerCase()
    .trim(),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(100, "Password cannot exceed 100 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number"),
  consentNoticeAcknowledged: z
    .boolean()
    .refine((val) => val === true, "Privacy notice acknowledgement is required"),
});

export const loginSchema = z.object({
  email: z.string().email("Invalid email address").toLowerCase().trim(),
  password: z.string().min(1, "Password is required"),
});

export type SignupInput = z.infer<typeof signupSchema>;
export type LoginInput = z.infer<typeof loginSchema>;

export interface UserDTO {
  id: string;
  name: string;
  email: string;
  createdAt: string | Date;
}

export interface SessionUser {
  userId: string;
  email: string;
  name: string;
}

export interface ConsentRecordDTO {
  id: string;
  userId: string;
  purpose: string;
  consentNotice: string;
  granted: boolean;
  grantedAt: string | Date;
}

export interface AuditLogDTO {
  id: string;
  userId?: string | null;
  action: string;
  details?: string | null;
  createdAt: string | Date;
}

// ==========================================
// DOMAIN TYPES FOR SERVICE LAYERS
// ==========================================

export type Gender = "MALE" | "FEMALE" | "OTHER";
export type ActivityLevel =
  | "SEDENTARY"
  | "LIGHTLY_ACTIVE"
  | "MODERATELY_ACTIVE"
  | "VERY_ACTIVE"
  | "EXTRA_ACTIVE";
export type FitnessGoal =
  | "WEIGHT_LOSS"
  | "MUSCLE_GAIN"
  | "MAINTENANCE"
  | "ENDURANCE"
  | "GENERAL_WELLNESS";
export type FoodPreference = "VEGETARIAN" | "NON_VEGETARIAN" | "VEGAN" | "EGGETARIAN";
export type WorkoutExperience = "BEGINNER" | "INTERMEDIATE" | "ADVANCED";
export type WorkoutEnvironment = "GYM" | "HOME" | "OUTDOORS" | "NO_EQUIPMENT" | "UNAVAILABLE";
export type SleepClassification = "GOOD" | "MODERATE" | "LOW";

export interface HealthProfileInput {
  name?: string;
  age: number;
  gender: Gender;
  heightCm: number;
  weightKg: number;
  activityLevel: ActivityLevel;
  fitnessGoal: FitnessGoal;
  foodPreference: FoodPreference;
  allergies?: string;
  dietaryRestrictions?: string;
  sleepScheduleHours: number;
  dailyRoutine?: string;
  workoutExperience: WorkoutExperience;
  workoutEnvironment?: WorkoutEnvironment;
  availableWorkoutMins: number;
  existingHealthConditions?: string;
  currentMedications?: string;
  lifestyleInfo?: string;
  stressLevel: "LOW" | "MODERATE" | "HIGH";
  typicalDailyActivity?: string;
  screenTimeHours: number;
}

export const healthProfileSchema = z.object({
  age: z.number().min(12).max(120),
  gender: z.enum(["MALE", "FEMALE", "OTHER"]),
  heightCm: z.number().min(100).max(250),
  weightKg: z.number().min(30).max(300),
  activityLevel: z.enum(["SEDENTARY", "LIGHTLY_ACTIVE", "MODERATELY_ACTIVE", "VERY_ACTIVE", "EXTRA_ACTIVE"]),
  fitnessGoal: z.enum(["WEIGHT_LOSS", "MUSCLE_GAIN", "MAINTENANCE", "ENDURANCE", "GENERAL_WELLNESS"]),
  foodPreference: z.enum(["VEGETARIAN", "NON_VEGETARIAN", "VEGAN", "EGGETARIAN"]),
  allergies: z.string().optional(),
  dietaryRestrictions: z.string().optional(),
  sleepScheduleHours: z.number().min(4).max(14),
  dailyRoutine: z.string().optional(),
  workoutExperience: z.enum(["BEGINNER", "INTERMEDIATE", "ADVANCED"]),
  workoutEnvironment: z.enum(["GYM", "HOME", "OUTDOORS", "NO_EQUIPMENT", "UNAVAILABLE"]).optional(),
  availableWorkoutMins: z.number().min(10).max(180),
  existingHealthConditions: z.string().optional(),
  currentMedications: z.string().optional(),
  lifestyleInfo: z.string().optional(),
  stressLevel: z.enum(["LOW", "MODERATE", "HIGH"]),
  typicalDailyActivity: z.string().optional(),
  screenTimeHours: z.number().min(0).max(24),
});

export type PlanCategory = "NUTRITION" | "WORKOUT" | "HYDRATION" | "SLEEP" | "HABIT" | "MINDFULNESS";

export interface PlanItemDTO {
  id: string;
  dailyPlanId?: string;
  category: PlanCategory;
  title: string;
  description: string;
  scheduledTime: string;
  durationMins?: number;
  targetValue?: string;
  completed: boolean;
  completedAt?: string | null;
  metadata?: string | null;
}

export interface DailyPlanDTO {
  id: string;
  userId: string;
  date: string;
  healthScore: number;
  adaptationReason?: string | null;
  items: PlanItemDTO[];
}

export interface AdaptiveTriggerInput {
  sleepHoursLogged?: number;
  sleepClassification?: SleepClassification;
  availableMins?: number;
  workoutEnvironment?: WorkoutEnvironment;
  location?: string;
  foodExclusion?: string;
  stressReported?: "LOW" | "MODERATE" | "HIGH";
  reason?: string;
}

export interface ExtractedLabMarker {
  markerName: string;
  value: number;
  unit: string;
  referenceRange: string;
  status: "NORMAL" | "ELEVATED" | "LOW" | "CRITICAL";
  confidence: number;
  explanation: string;
  isRedFlag?: boolean;
}

export interface FoodItem {
  id: string;
  name: string;
  hindiName?: string;
  category: string;
  caloriesPer100g: number;
  proteinPer100g: number;
  proteinG?: number;
  carbsPer100g: number;
  fatPer100g: number;
  servingSizeG?: number;
  servingSize?: number;
  isVegetarian: boolean;
  isVegan?: boolean;
  allergens?: string[];
  commonAllergens?: string[];
}

export interface Exercise {
  id: string;
  name?: string;
  title: string;
  category: string;
  targetMuscle: string;
  equipment?: string;
  equipmentRequired: string;
  durationMins: number;
  burnCaloriesApprox: number;
  difficulty: string;
  instructions: string;
  defaultSets?: number;
  defaultReps?: string;
}

export interface CalculatedHealthMetrics {
  bmr: number;
  tdee: number;
  waterTargetMl?: number;
  targetWaterMl?: number;
  targetCalories: number;
  targetProteinG: number;
  targetCarbsG: number;
  targetFatG: number;
  bmi?: number;
  bmiCategory?: string;
}
