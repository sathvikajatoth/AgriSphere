export type UserRole = 'farmer' | 'expert' | 'officer' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  location?: string;
  farmSize?: number; // in acres
  soilType?: string;
  createdAt: string;
}

export interface CropRecommendationInput {
  soilType: string;
  soilPH: number;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  season: 'kharif' | 'rabi' | 'zaid' | 'all';
  rainfall: number;
  temperature: number;
  location: string;
}

export interface RecommendedCrop {
  cropName: string;
  suitabilityScore: number; // 0 - 100
  expectedYield: string; // e.g., "1.5 - 2.0 Tons/Acre"
  suitabilityReasons: string[];
  cultivationGuide: {
    sowingPeriod: string;
    waterRequirement: string;
    temperatureRange: string;
    harvestTime: string;
    steps: string[];
  };
}

export interface WeatherInfo {
  location: string;
  temp: number;
  humidity: number;
  windSpeed: number;
  condition: string; // e.g., "Sunny", "Rainy"
  rainPrediction: number; // e.g., 85%
  alerts: string[];
  forecast: {
    day: string;
    tempDay: number;
    tempNight: number;
    condition: string;
    rainProb: number;
  }[];
}

export interface DiseaseDetectionResult {
  cropType: string;
  detectedDisease: string;
  confidenceScore: number; // 0 - 100
  symptoms: string[];
  treatments: string[];
  preventiveMeasures: string[];
}

export interface FertilizerRecommendationInput {
  cropName: string;
  soilType: string;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  growthStage: 'sowing' | 'vegetative' | 'flowering' | 'harvesting';
}

export interface FertilizerRecommendationResult {
  recommendedFertilizer: string;
  quantityRequired: string; // e.g. "50kg / Acre"
  applicationSchedule: string[];
  costEstimate: number; // in INR
  organicAlternatives: string[];
}

export interface ChatMessage {
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
}

export interface IrrigationInput {
  cropName: string;
  soilMoisture: number; // percentage
  location: string;
}

export interface IrrigationOutput {
  waterRequirement: string; // e.g. "Moderate (approx 2000 Liters/Acre)"
  irrigationSchedule: string; // e.g. "Every 3 days in current weather"
  savingsTips: string[];
  actionRequired: boolean;
}

export interface MarketPriceItem {
  commodity: string;
  marketName: string;
  currentPrice: number; // per quintal
  maxPrice: number;
  minPrice: number;
  previousPrice: number; // for showing trend
  currency: string;
  district: string;
  state: string;
  bestSellingTime: string;
}

export interface GovernmentScheme {
  id: string;
  name: string;
  authority: string; // central or state
  description: string;
  benefits: string;
  eligibilityCriteria: string[];
  applicationSteps: string[];
  link: string;
  category: string;
}

export interface AgricultureNews {
  id: string;
  title: string;
  summary: string;
  content: string;
  source: string;
  date: string;
  category: 'technology' | 'government' | 'weather' | 'general';
  imageUrl?: string;
}

export interface YieldInput {
  cropName: string;
  areaAcres: number;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  averageRainfall: number;
}

export interface YieldPredictionResult {
  expectedProduction: number; // tonnes
  yieldPerAcre: number; // tonnes/acre
  revenueEstimation: number; // INR
  riskAssessment: {
    riskLevel: 'Low' | 'Medium' | 'High';
    riskFactors: string[];
    mitigationStrategies: string[];
  };
}

export interface AdminUsageStats {
  totalUsers: number;
  totalPredictions: number;
  totalDiseaseScans: number;
  totalChatMessages: number;
  activeSessionsToday: number;
  cropAnalytics: { crop: string; count: number }[];
}
