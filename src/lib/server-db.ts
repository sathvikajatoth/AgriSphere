import { 
  User, RecommendedCrop, WeatherInfo, DiseaseDetectionResult, 
  FertilizerRecommendationResult, MarketPriceItem, GovernmentScheme, 
  AgricultureNews, YieldPredictionResult, AdminUsageStats, ChatMessage
} from '../types';

// Let's implement an in-memory/JSON state database that pre-loads incredible sample data
// to act as MongoDB collections for final year demonstration!
export class ServerDatabase {
  users: User[] = [
    {
      id: 'usr_1',
      name: 'Ramesh Kumar',
      email: 'ramesh@agrisphere.com',
      role: 'farmer',
      phone: '+91 98765 43210',
      location: 'Punjab, India',
      farmSize: 5.4,
      soilType: 'Alluvial',
      createdAt: new Date().toISOString()
    },
    {
      id: 'usr_2',
      name: 'Dr. Savitha Murthy',
      email: 'savitha@agrisphere.com',
      role: 'expert',
      phone: '+91 94440 12345',
      location: 'Telangana, India',
      createdAt: new Date().toISOString()
    },
    {
      id: 'usr_admin',
      name: 'AgriSphere Admin',
      email: 'admin@agrisphere.com',
      role: 'admin',
      phone: '+91 90000 00000',
      location: 'New Delhi, India',
      createdAt: new Date().toISOString()
    }
  ];

  passwords: Record<string, string> = {
    'ramesh@agrisphere.com': 'farmer123',
    'savitha@agrisphere.com': 'expert123',
    'admin@agrisphere.com': 'admin123'
  };

  crops = [
    { name: 'Rice', season: 'kharif', pHRange: [5.5, 6.5], waterReq: 'High', expectedYield: '1.8 - 2.5 Tons/Acre' },
    { name: 'Wheat', season: 'rabi', pHRange: [6.0, 7.0], waterReq: 'Moderate', expectedYield: '1.5 - 2.0 Tons/Acre' },
    { name: 'Cotton', season: 'kharif', pHRange: [6.0, 8.0], waterReq: 'Moderate', expectedYield: '0.8 - 1.2 Tons/Acre' },
    { name: 'Maize', season: 'kharif', pHRange: [5.8, 7.2], waterReq: 'Moderate', expectedYield: '2.0 - 2.8 Tons/Acre' },
    { name: 'Tomato', season: 'zaid', pHRange: [6.0, 6.8], waterReq: 'Moderate', expectedYield: '8.0 - 12.0 Tons/Acre' },
    { name: 'Potato', season: 'rabi', pHRange: [5.2, 6.4], waterReq: 'Moderate', expectedYield: '7.0 - 10.0 Tons/Acre' },
    { name: 'Chilli', season: 'all', pHRange: [6.0, 7.0], waterReq: 'Low', expectedYield: '1.2 - 1.8 Tons/Acre' }
  ];

  schemes: GovernmentScheme[] = [
    {
      id: 'sch_1',
      name: 'Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)',
      authority: 'Central Government',
      description: 'An initiative by the Government of India in which all farmers get up to ₹6,000 per year in three installments as minimum income support.',
      benefits: '₹6,000 per year, directly transferred to the bank accounts of farmers in three equal installments of ₹2,000.',
      eligibilityCriteria: [
        'Small and marginal farmer families',
        'Own cultivable land up to 2 hectares in their name',
        'Must have active bank accounts linked with Aadhaar'
      ],
      applicationSteps: [
        'Visit the PM-KISAN Portal (pmkisan.gov.in)',
        'Click on "New Farmer Registration"',
        'Enter Aadhaar number and OTP sent to registered mobile',
        'Fill state, district, crop lands details, upload documents, and submit'
      ],
      link: 'https://pmkisan.gov.in',
      category: 'Income Support'
    },
    {
      id: 'sch_2',
      name: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
      authority: 'Central Government',
      description: 'An actuarial premium based Crop Insurance Scheme. It provides financial support to farmers suffering crop loss/damage arising out of natural calamities.',
      benefits: 'Comprehensive risk insurance covers for crop cycle from pre-sowing to post-harvest. Premium rates are very low (1.5% to 2% paid by farmers, rest subsidized).',
      eligibilityCriteria: [
        'All farmers including sharecroppers and tenant farmers growing food crops, oilseeds, and commercial/horticultural crops',
        'Must have insurable interest in the crop'
      ],
      applicationSteps: [
        'Visit PMFBY official website or nearest commercial/cooperative bank',
        'Register your landholding account number and crop sowing statistics',
        'Pay the minor premium online or via agent and download the insurance policy'
      ],
      link: 'https://pmfby.gov.in',
      category: 'Crop Insurance'
    },
    {
      id: 'sch_3',
      name: 'Rythu Bandhu Scheme',
      authority: 'State Government (Telangana)',
      description: 'Farmers Investment Support Scheme (FISS) is a welfare program to support farmer investment for two crops a year.',
      benefits: '₹5,000 per acre per season (total ₹10,000 per year) direct credit to purchase inputs like seeds, fertilizers, and pesticides.',
      eligibilityCriteria: [
        'Must be a resident agricultural landowner in Telangana',
        'Land must be registered in online Pattadar Dharani portal'
      ],
      applicationSteps: [
        'Verify land listing on Dharani portal',
        'Submit Pattadar Passbook and Aadhaar linked bank account details to local Agricultural Extension Officer (AEO)',
        'Check approval status online'
      ],
      link: 'https://dharani.telangana.gov.in',
      category: 'Input Subsidy'
    },
    {
      id: 'sch_4',
      name: 'Soil Health Card Scheme',
      authority: 'Central Government',
      description: 'Assists State Governments to issue Soil Health Cards to all farmers in the country, providing crop-wise recommendations of nutrients.',
      benefits: 'Detailed structural soil report every 2 years indicating deficiencies and precise fertilizer recommendations for optimized growth.',
      eligibilityCriteria: [
        'All land-holding farmers across India are eligible to receive a free report card'
      ],
      applicationSteps: [
        'Submit soil sample from 5 spots on your farm to local Krishi Vigyan Kendra (KVK)',
        'Local coordinates and parameters will be fed into national server',
        'Download custom health report via mobile number on national portal'
      ],
      link: 'https://soilhealth.dac.gov.in',
      category: 'Soil Management'
    }
  ];

  news: AgricultureNews[] = [
    {
      id: 'news_1',
      title: 'Monsoon Arrivals Forecast: Normal Sowing expected in Kharif 2026',
      summary: 'The Indian Meteorological Department reports an optimal monsoon pattern, predicting normal rainfall across agricultural heartlands.',
      content: 'Agricultural scientists are advising farmers in Punjab, Haryana, and Andhra Pradesh to prepare seed beds for paddy and cotton cultivation. The timely monsoon is projected to stabilize ground-water parameters and boost initial vegetative cycles.',
      source: 'Krishi Jagran',
      date: '2026-06-12',
      category: 'weather'
    },
    {
      id: 'news_2',
      title: 'Precision Farming & AI Drone Subsidies Announced',
      summary: 'Government rolls out 50% capital subsidies for custom AI drone systems and multi-spectral sensors for pest detection.',
      content: 'In its latest tech push, the Agriculture Department has approved grants targeting B.Tech startup integrations, allowing farmer cooperatives to acquire drones for automated liquid fertilizer spraying and early crop stress identification.',
      source: 'AgriTech India Daily',
      date: '2026-06-15',
      category: 'technology'
    },
    {
      id: 'news_3',
      title: 'Chilli Crop Pest Warning: Integrated Management Practices',
      summary: 'Alert issued for southern states concerning black thrips infestation under humid conditions.',
      content: 'Farming guidelines suggest spraying organic neem-oil extract and setting up blue sticky traps. Soil moisture must be maintained below excessive levels. Scientists recommend using bio-pesticides first before chemical solutions.',
      source: 'Central Research Institute',
      date: '2026-06-14',
      category: 'government'
    }
  ];

  marketPrices: MarketPriceItem[] = [
    { commodity: 'Rice (Basmati)', marketName: 'Amritsar', currentPrice: 4200, maxPrice: 4500, minPrice: 3800, previousPrice: 4100, currency: 'INR', district: 'Amritsar', state: 'Punjab', bestSellingTime: 'Late November' },
    { commodity: 'Wheat', marketName: 'Karnal Mandi', currentPrice: 2275, maxPrice: 2400, minPrice: 2150, previousPrice: 2250, currency: 'INR', district: 'Karnal', state: 'Haryana', bestSellingTime: 'April - May' },
    { commodity: 'Cotton (Kapas)', marketName: 'Warangal Mandi', currentPrice: 7100, maxPrice: 7500, minPrice: 6600, previousPrice: 7200, currency: 'INR', district: 'Warangal', state: 'Telangana', bestSellingTime: 'January' },
    { commodity: 'Maize', marketName: 'Guntur Mandi', currentPrice: 1950, maxPrice: 2100, minPrice: 1800, previousPrice: 1900, currency: 'INR', district: 'Guntur', state: 'Andhra Pradesh', bestSellingTime: 'March' },
    { commodity: 'Tomato', marketName: 'Nashik Market', currentPrice: 1500, maxPrice: 2200, minPrice: 1000, previousPrice: 1300, currency: 'INR', district: 'Nashik', state: 'Maharashtra', bestSellingTime: 'Immediate harvest' },
    { commodity: 'Potato', marketName: 'Agra Mandi', currentPrice: 1650, maxPrice: 1800, minPrice: 1400, previousPrice: 1700, currency: 'INR', district: 'Agra', state: 'Uttar Pradesh', bestSellingTime: 'February' },
    { commodity: 'Chilli (Dry)', marketName: 'Guntur Market', currentPrice: 18500, maxPrice: 21000, minPrice: 16000, previousPrice: 18000, currency: 'INR', district: 'Guntur', state: 'Andhra Pradesh', bestSellingTime: 'May' }
  ];

  predictionsCount = 42;
  diseaseScansCount = 28;
  chatHistory: ChatMessage[] = [];

  // Helper for generating recommendations
  getCropRecommendations(input: any): RecommendedCrop[] {
    const results: RecommendedCrop[] = [];
    const ph = parseFloat(input.soilPH) || 6.5;
    const season = input.season || 'all';
    
    // Simple rule-based filtering & ranking matching soil/ph requirements
    this.crops.forEach(crop => {
      let score = 70; // Baseline
      const [minPh, maxPh] = crop.pHRange;
      
      // pH matching
      if (ph >= minPh && ph <= maxPh) {
        score += 15;
      } else if (ph < minPh - 0.5 || ph > maxPh + 0.5) {
        score -= 20;
      } else {
        score -= 5;
      }

      // Season matching
      if (season === 'all' || crop.season === 'all' || crop.season === season) {
        score += 15;
      } else {
        score -= 15;
      }

      // Soil guidelines
      if (input.soilType === 'Clayey' && crop.name === 'Rice') score += 10;
      if (input.soilType === 'Loamy' && crop.name === 'Wheat') score += 10;
      if (input.soilType === 'Sandy' && crop.name === 'Chilli') score += 10;
      if (input.soilType === 'Black' && crop.name === 'Cotton') score += 15;

      // Ensure scores stay between 40 and 98 for realistic mock percentage
      score = Math.max(40, Math.min(98, score));

      // Build guide
      results.push({
        cropName: crop.name,
        suitabilityScore: score,
        expectedYield: crop.expectedYield,
        suitabilityReasons: [
          `Soil pH (${ph}) is highly compatible with ${crop.name}'s required range (${minPh} - ${maxPh}).`,
          `${crop.name} is a ${crop.season === 'all' ? 'highly versatile' : crop.season + ' season'} crop suitable for your selection.`,
          `Your ${input.soilType || 'Loamy'} soil provides solid rooting characteristics for this plant.`
        ],
        cultivationGuide: {
          sowingPeriod: crop.season === 'kharif' ? 'June - July' : crop.season === 'rabi' ? 'October - November' : 'March - April',
          waterRequirement: crop.waterReq,
          temperatureRange: crop.name === 'Rice' ? '22°C - 32°C' : crop.name === 'Wheat' ? '15°C - 25°C' : '20°C - 35°C',
          harvestTime: crop.season === 'kharif' ? 'October - November' : crop.season === 'rabi' ? 'March - April' : 'May - June',
          steps: [
            `Field preparation: Plough 2-3 times to create a fine tilth and apply organic manure.`,
            `Sowing: Maintain proper spacing (depends on row constraints) and soil depth of 2-3 cm.`,
            `Irrigation: Maintain visual moisture bounds; irrigate ${crop.waterReq === 'High' ? 'continually' : 'periodically during key stages'}.`,
            `Weeding & Protection: Hand weed after 25 days, apply recommended organic nitrogen inputs.`,
            `Harvest: Harvest manually or mechanically when leaves yellow or crop moisture target is reached.`
          ]
        }
      });
    });

    this.predictionsCount++;
    return results.sort((a, b) => b.suitabilityScore - a.suitabilityScore);
  }

  getFertilizerRecommendation(input: any): FertilizerRecommendationResult {
    const nitrogen = parseFloat(input.nitrogen) || 40;
    const phosphorus = parseFloat(input.phosphorus) || 30;
    const potassium = parseFloat(input.potassium) || 30;
    const crop = input.cropName || 'Wheat';
    const stage = input.growthStage || 'vegetative';

    let fertilizer = 'NPK 19-19-19';
    let qty = '50 kg / Acre';
    let cost = 1200;
    let schedule = [
      'Apply 50% during final land preparation (Basal Dose)',
      'Apply 25% at 30 days after sowing during active tillering',
      'Apply remaining 25% at flowering initiation stage'
    ];
    let organics = ['Well-decomposed Farmyard Manure (FYM)', 'Vermicompost (2 tons/Acre)', 'Neem cake application'];

    if (crop === 'Rice') {
      cost = 1450;
      if (nitrogen < 30) {
        fertilizer = 'Urea + Single Super Phosphate (SSP)';
        qty = '80 kg Urea + 100 kg SSP / Acre';
        schedule[1] = 'Top-dress Urea at 21 days after transplanting';
      } else {
        fertilizer = 'NPK 20-20-0 + Gypsum';
        qty = '60 kg / Acre';
      }
    } else if (crop === 'Cotton') {
      cost = 1800;
      fertilizer = 'DAP (Di-Ammonium Phosphate) + MOP';
      qty = '75 kg DAP + 40 kg MOP / Acre';
      schedule = [
        'Basal placement of full Phosphorus and Potassium',
        'Split application of Nitrogen at 45 days and flowering',
        'Foliar spray of 2% Magnesium Sulphate during boll development'
      ];
    } else if (crop === 'Chilli' || crop === 'Tomato') {
      cost = 2100;
      fertilizer = 'Calcium Nitrate + Micro-nutrients';
      qty = '30 kg / Acre';
      schedule = [
        'Apply NPK complex at planting',
        'Calcium Nitrate spray at fruiting stage to prevent blossom end rot',
        'Foliar multi-micronutrient spray twice during active growth'
      ];
    }

    return {
      recommendedFertilizer: fertilizer,
      quantityRequired: qty,
      applicationSchedule: schedule,
      costEstimate: cost,
      organicAlternatives: organics
    };
  }

  getWeatherForLocation(location: string): WeatherInfo {
    const locLower = (location || '').toLowerCase();
    let temp = 31;
    let humidity = 65;
    let windSpeed = 12;
    let condition = 'Sunny';
    let rainPrediction = 15;
    let alerts: string[] = [];

    if (locLower.includes('telangana') || locLower.includes('hyd') || locLower.includes('guntur') || locLower.includes('andhra')) {
      temp = 34;
      humidity = 55;
      condition = 'Partly Cloudy';
      rainPrediction = 30;
      alerts = ['Optimal soil preparation humidity detected. Good time to sow!'];
    } else if (locLower.includes('punjab') || locLower.includes('amritsar')) {
      temp = 38;
      humidity = 45;
      condition = 'Clear Sky';
      rainPrediction = 5;
      alerts = ['High heat indexes observed. Ensure morning irrigation routine to mitigate water stress.'];
    } else if (locLower.includes('shimla') || locLower.includes('hill') || locLower.includes('cool')) {
      temp = 20;
      humidity = 80;
      condition = 'Rainy';
      rainPrediction = 85;
      alerts = ['Heavy rain alert. Check field drainage channels immediately to prevent water logging.'];
    }

    return {
      location: location || 'Guntur, Andhra Pradesh',
      temp,
      humidity,
      windSpeed,
      condition,
      rainPrediction,
      alerts: alerts.length > 0 ? alerts : ['All agricultural parameters standard. Sowing indexes good.'],
      forecast: [
        { day: 'Mon', tempDay: temp, tempNight: temp - 8, condition, rainProb: rainPrediction },
        { day: 'Tue', tempDay: temp + 1, tempNight: temp - 7, condition: 'Partly Cloudy', rainProb: rainPrediction + 10 },
        { day: 'Wed', tempDay: temp - 2, tempNight: temp - 9, condition: 'Light Showers', rainProb: 65 },
        { day: 'Thu', tempDay: temp - 1, tempNight: temp - 8, condition: 'Cloudy', rainProb: 40 },
        { day: 'Fri', tempDay: temp, tempNight: temp - 7, condition: 'Mostly Sunny', rainProb: 20 },
        { day: 'Sat', tempDay: temp + 1, tempNight: temp - 8, condition: 'Sunny', rainProb: 10 },
        { day: 'Sun', tempDay: temp + 2, tempNight: temp - 6, condition: 'Sunny', rainProb: 5 }
      ]
    };
  }

  getStats(): AdminUsageStats {
    let cropCounts: Record<string, number> = {
      'Rice': 15,
      'Wheat': 12,
      'Cotton': 8,
      'Maize': 4,
      'Tomato': 3
    };

    return {
      totalUsers: this.users.length,
      totalPredictions: this.predictionsCount,
      totalDiseaseScans: this.diseaseScansCount,
      totalChatMessages: this.chatHistory.length + 120, // baseline
      activeSessionsToday: 8,
      cropAnalytics: Object.keys(cropCounts).map(crop => ({ crop, count: cropCounts[crop] }))
    };
  }
}

export const db = new ServerDatabase();
