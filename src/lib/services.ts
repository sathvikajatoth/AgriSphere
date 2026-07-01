import { 
  User, CropRecommendationInput, RecommendedCrop, WeatherInfo, 
  DiseaseDetectionResult, FertilizerRecommendationInput, FertilizerRecommendationResult, 
  IrrigationInput, IrrigationOutput, MarketPriceItem, GovernmentScheme, 
  AgricultureNews, YieldInput, YieldPredictionResult, AdminUsageStats 
} from '../types';

const API_BASE = '/api';

function getHeaders() {
  const token = localStorage.getItem('agrisphere_token') || sessionStorage.getItem('agrisphere_token');
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
}

export const services = {
  // 1. Auth Services
  async register(data: any): Promise<{ token: string; user: User }> {
    const res = await fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Failed to register');
    }
    return res.json();
  },

  async login(data: any): Promise<{ token: string; user: User }> {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Failed to login');
    }
    return res.json();
  },

  async forgotPassword(data: any): Promise<{ message: string }> {
    const res = await fetch(`${API_BASE}/auth/forgot-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Failed to reset password');
    }
    return res.json();
  },

  async getProfile(): Promise<User> {
    const res = await fetch(`${API_BASE}/auth/profile`, {
      headers: getHeaders()
    });
    if (!res.ok) throw new Error('Session expired');
    return res.json();
  },

  async updateProfile(data: any): Promise<User> {
    const res = await fetch(`${API_BASE}/auth/profile`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error('Failed to update profile');
    return res.json();
  },

  // 2. Weather
  async getWeather(location: string): Promise<WeatherInfo> {
    const res = await fetch(`${API_BASE}/weather?location=${encodeURIComponent(location)}`, {
      headers: getHeaders()
    });
    if (!res.ok) throw new Error('Failed to fetch weather');
    return res.json();
  },

  // 3. Crop Recommendations
  async getCropRecommendations(input: CropRecommendationInput): Promise<{ recommendations: RecommendedCrop[]; aiSummary: string; geminiStatus: string }> {
    const res = await fetch(`${API_BASE}/crop-recommendation`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(input)
    });
    if (!res.ok) throw new Error('Failed to get crop recommendations');
    return res.json();
  },

  // 4. Fertilizer recommendations
  async getFertilizerRecommendation(input: FertilizerRecommendationInput): Promise<FertilizerRecommendationResult> {
    const res = await fetch(`${API_BASE}/fertilizers`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(input)
    });
    if (!res.ok) throw new Error('Failed to get fertilizer guidelines');
    return res.json();
  },

  // 5. Irrigation Management
  async getIrrigationSchedule(input: IrrigationInput): Promise<IrrigationOutput> {
    const res = await fetch(`${API_BASE}/irrigation`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(input)
    });
    if (!res.ok) throw new Error('Failed to compute irrigation schedule');
    return res.json();
  },

  // 6. Disease Detection
  async detectDisease(cropType: string, base64Image: string | null, selectedSymptoms: string[]): Promise<DiseaseDetectionResult> {
    const res = await fetch(`${API_BASE}/disease-detection`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ cropType, image: base64Image, selectedSymptoms })
    });
    if (!res.ok) throw new Error('Failed to run AI disease diagnosis');
    return res.json();
  },

  // 7. Chatbot Communication
  async sendChatMessage(prompt: string, language: string, history: any[]): Promise<{ response: string }> {
    const res = await fetch(`${API_BASE}/chatbot`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ prompt, language, history })
    });
    if (!res.ok) throw new Error('Chatbot offline');
    return res.json();
  },

  // 8. Market Intelligence
  async getMarketPrices(): Promise<MarketPriceItem[]> {
    const res = await fetch(`${API_BASE}/market-prices`, {
      headers: getHeaders()
    });
    if (!res.ok) throw new Error('Failed to get market price metrics');
    return res.json();
  },

  // 9. Government Schemes
  async getSchemes(): Promise<GovernmentScheme[]> {
    const res = await fetch(`${API_BASE}/schemes`, {
      headers: getHeaders()
    });
    if (!res.ok) throw new Error('Failed to load portal schemes');
    return res.json();
  },

  async checkEligibility(schemeId: string, data: any): Promise<{ eligible: boolean; reasons: string[] }> {
    const res = await fetch(`${API_BASE}/schemes/check`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ schemeId, ...data })
    });
    if (!res.ok) throw new Error('Failed to evaluate eligibility');
    return res.json();
  },

  // 10. News Updates
  async getNews(): Promise<AgricultureNews[]> {
    const res = await fetch(`${API_BASE}/news`, {
      headers: getHeaders()
    });
    if (!res.ok) throw new Error('Failed to load news articles');
    return res.json();
  },

  // 11. Yield predictions
  async predictYield(input: YieldInput): Promise<YieldPredictionResult> {
    const res = await fetch(`${API_BASE}/yield-prediction`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(input)
    });
    if (!res.ok) throw new Error('Failed to estimate harvest yield');
    return res.json();
  },

  // 12. Admin Services
  async getAdminStats(): Promise<AdminUsageStats> {
    const res = await fetch(`${API_BASE}/admin/stats`, {
      headers: getHeaders()
    });
    if (!res.ok) throw new Error('Failed to load admin stats');
    return res.json();
  },

  async getUsers(): Promise<User[]> {
    const res = await fetch(`${API_BASE}/admin/users`, {
      headers: getHeaders()
    });
    if (!res.ok) throw new Error('Failed to fetch user directory');
    return res.json();
  },

  async deleteUser(id: string): Promise<void> {
    const res = await fetch(`${API_BASE}/admin/users/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    });
    if (!res.ok) throw new Error('Failed to delete user record');
  }
};
