import React, { useState, useEffect, useRef } from 'react';
import { services } from '../lib/services';
import { DiseaseDetectionResult } from '../types';
import { 
  Upload, ShieldAlert, CheckCircle, Sparkles, AlertTriangle, RefreshCw, XCircle, AlertCircle, 
  FileImage, ClipboardList, MapPin, Phone, ExternalLink, Navigation, Compass, 
  Map as MapIcon, Search, ShoppingBag, Landmark, Sprout, HeartPulse, Check, Plus, ChevronDown, ChevronUp 
} from 'lucide-react';

const BUILT_IN_CROPS = [
  "Maize", "Corn", "Rice", "Wheat", "Barley", "Millet", "Sorghum", "Cotton", "Sugarcane", "Groundnut",
  "Peanut", "Soybean", "Sunflower", "Mustard", "Sesame", "Tomato", "Potato", "Onion", "Garlic", "Brinjal",
  "Eggplant", "Chilli", "Capsicum", "Okra", "Cabbage", "Cauliflower", "Broccoli", "Carrot", "Radish", "Beetroot",
  "Spinach", "Lettuce", "Cucumber", "Pumpkin", "Bottle Gourd", "Bitter Gourd", "Ridge Gourd", "Snake Gourd", "Ash Gourd", "Watermelon",
  "Muskmelon", "Papaya", "Banana", "Mango", "Guava", "Apple", "Orange", "Lemon", "Pomegranate", "Grapes",
  "Pear", "Peach", "Plum", "Cherry", "Dragon Fruit", "Jackfruit", "Coconut", "Arecanut", "Coffee", "Tea",
  "Black Pepper", "Cardamom", "Turmeric", "Ginger", "Coriander", "Mint", "Fenugreek", "Cashew", "Rubber", "Jute",
  "Tobacco", "Avocado", "Strawberry", "Blueberry", "Blackberry", "Raspberry", "Pineapple", "Kiwi", "Almond", "Walnut",
  "Pistachio", "Chickpea", "Lentil", "Green Gram", "Black Gram", "Pigeon Pea", "Cowpea", "French Bean", "Cluster Bean", "Broad Bean",
  "Sweet Potato", "Tapioca", "Yam", "Colocasia", "Clove", "Nutmeg", "Cinnamon", "Vanilla", "Cocoa", "Saffron",
  "Marigold", "Rose", "Jasmine", "Chrysanthemum", "Tulip", "Orchid", "Lavender", "Aloe Vera", "Neem", "Ashwagandha"
];

const highlightMatch = (text: string, query: string) => {
  if (!query.trim()) return <span>{text}</span>;
  const regex = new RegExp(`(${query.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')})`, 'gi');
  const parts = text.split(regex);
  return (
    <span>
      {parts.map((part, i) => 
        regex.test(part) ? (
          <mark key={i} className="bg-emerald-100 text-emerald-950 font-extrabold rounded-sm px-0.5">
            {part}
          </mark>
        ) : (
          part
        )
      )}
    </span>
  );
};

export default function DiseaseDetection() {
  const [loading, setLoading] = useState(false);
  const [cropType, setCropType] = useState('Chilli');
  const [image, setImage] = useState<string | null>(null);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [result, setResult] = useState<DiseaseDetectionResult | null>(null);

  // Searchable Crop Selector states
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Sync searchQuery with cropType
  useEffect(() => {
    setSearchQuery(cropType);
  }, [cropType]);

  // Click outside to close dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Filter crops in real time
  const trimmedQuery = searchQuery.trim().toLowerCase();
  const filteredSuggestions = BUILT_IN_CROPS.filter(crop =>
    crop.toLowerCase().includes(trimmedQuery)
  );

  const handleSelectCrop = (crop: string) => {
    setCropType(crop);
    setIsDropdownOpen(false);
    setFocusedIndex(-1);
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    setIsDropdownOpen(true);
    e.target.select();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isDropdownOpen) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        setIsDropdownOpen(true);
        e.preventDefault();
      }
      return;
    }

    const suggestionsCount = filteredSuggestions.length;
    const hasCustomOption = trimmedQuery.length > 0 && !BUILT_IN_CROPS.some(c => c.toLowerCase() === trimmedQuery);
    const totalOptionsCount = suggestionsCount + (hasCustomOption ? 1 : 0);

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setFocusedIndex(prev => {
        const next = prev + 1;
        return next >= totalOptionsCount ? 0 : next;
      });
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setFocusedIndex(prev => {
        const next = prev - 1;
        return next < 0 ? totalOptionsCount - 1 : next;
      });
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (focusedIndex >= 0 && focusedIndex < totalOptionsCount) {
        if (focusedIndex < suggestionsCount) {
          handleSelectCrop(filteredSuggestions[focusedIndex]);
        } else {
          handleSelectCrop(searchQuery);
        }
      } else if (suggestionsCount > 0) {
        handleSelectCrop(filteredSuggestions[0]);
      } else if (hasCustomOption) {
        handleSelectCrop(searchQuery);
      }
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setIsDropdownOpen(false);
      setFocusedIndex(-1);
      (e.target as HTMLInputElement).blur();
    }
  };

  // Auto scroll focused item into view
  useEffect(() => {
    if (focusedIndex >= 0 && isDropdownOpen) {
      const el = document.getElementById(`crop-option-${focusedIndex}`);
      if (el) {
        el.scrollIntoView({ block: 'nearest' });
      }
    }
  }, [focusedIndex, isDropdownOpen]);

  // States for user location, presets, filtering, and interaction
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number; label: string; isDefault: boolean }>({
    lat: 16.3067, // Guntur, AP (Default Chilli & Cotton Belt)
    lng: 80.4365,
    label: 'Guntur Regional Farm Hub (AP)',
    isDefault: true
  });
  const [fetchingLatLng, setFetchingLatLng] = useState(false);
  const [geoErrorMsg, setGeoErrorMsg] = useState<string | null>(null);
  const [selectedShopId, setSelectedShopId] = useState<string | null>('shop-1'); // Default select Sri Lakshmi for rich initial display
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('all');
  const [hoveredShopId, setHoveredShopId] = useState<string | null>(null);

  // Auto trigger geolocation/simulation setup when disease is detected
  useEffect(() => {
    if (result) {
      // Set Guntur coordinates for Chilli/Cotton/Tomato, Punjab for Wheat, Shimla for Potato/Apple
      const crop = (result.cropType || '').toLowerCase();
      if (crop.includes('wheat')) {
        setUserLocation({
          lat: 31.6340,
          lng: 74.8723,
          label: 'Amritsar Wheat Belt Preset (Punjab)',
          isDefault: true
        });
      } else if (crop.includes('potato') || crop.includes('apple')) {
        setUserLocation({
          lat: 31.1048,
          lng: 77.1734,
          label: 'Shimla Potato Orchards Preset (HP)',
          isDefault: true
        });
      } else {
        setUserLocation({
          lat: 16.3067,
          lng: 80.4365,
          label: 'Guntur Regional Farm Hub Preset (AP)',
          isDefault: true
        });
      }
      setSelectedShopId('shop-1'); // auto-focus sri lakshmi fertilizers
    }
  }, [result]);

  // Dynamic coordinates switcher for manual agricultural presets
  const applyPresetHub = (preset: string) => {
    setGeoErrorMsg(null);
    if (preset === 'guntur') {
      setUserLocation({ lat: 16.3067, lng: 80.4365, label: 'Guntur Regional Farm Hub (AP)', isDefault: true });
    } else if (preset === 'punjab') {
      setUserLocation({ lat: 31.6340, lng: 74.8723, label: 'Amritsar Wheat Belt (Punjab)', isDefault: true });
    } else if (preset === 'shimla') {
      setUserLocation({ lat: 31.1048, lng: 77.1734, label: 'Shimla Potato Orchards (HP)', isDefault: true });
    }
    setSelectedShopId('shop-1');
  };

  // Browser Geolocation trigger
  const requestGeoLocation = () => {
    if (!navigator.geolocation) {
      setGeoErrorMsg('Geolocation is not supported by your browser.');
      return;
    }
    setFetchingLatLng(true);
    setGeoErrorMsg(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          label: 'My Farm Location (Browser GPS)',
          isDefault: false
        });
        setFetchingLatLng(false);
        setSelectedShopId('shop-1');
      },
      (err) => {
        console.warn('Geolocation lookup issue:', err);
        setGeoErrorMsg('Geolocation permission denied or timed out (iframe constraints apply). Switched to Guntur regional backup.');
        setFetchingLatLng(false);
      },
      { enableHighAccuracy: true, timeout: 6000 }
    );
  };

  // Safe distance computer based on earth radius (km)
  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371; // km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    const d = R * c;
    return parseFloat(d.toFixed(1)); // 1 decimal place precision
  };

  // Helper product-remedy database based on detected disease name
  const getProductRecommendations = (disease: string) => {
    const dLower = (disease || '').toLowerCase();
    if (dLower.includes('blight')) {
      return {
        diseaseName: 'Leaf Blight (Alternaria / Phytophthora)',
        products: ['Mancozeb', 'Copper Oxychloride'],
        description: 'Highly effective contact protectant fungicides. Spray thoroughly at early symptom emergence.'
      };
    } else if (dLower.includes('rust')) {
      return {
        diseaseName: 'Yellow Rust Disease (Puccinia)',
        products: ['Tebuconazole', 'Propiconazole'],
        description: 'Systemic triazole fungicides targeting spore respiration and halting leaf yellow vectors.'
      };
    } else if (dLower.includes('virus') || dLower.includes('curl')) {
      return {
        diseaseName: 'Viral Leaf Curl Vector Control',
        products: ['Imidacloprid', 'Neem Seed Extract', 'Yellow Sticky Traps'],
        description: 'Targets vector insects (whiteflies, aphids) to arrest viral spreading across crop borders.'
      };
    } else {
      // Default or other pathogen
      return {
        diseaseName: disease || 'Pathogenic Leaf Infection',
        products: ['Trichoderma Viride Bio-Fungicide', 'Copper Oxychloride'],
        description: 'Broad spectrum defensive micro-biological inputs to reconstruct healthy foliage green turgor.'
      };
    }
  };

  // Base list of Agro centers with coordinate offsets
  const baseAgroCenters = [
    {
      id: 'shop-1',
      name: 'Sri Lakshmi Fertilizers & Pesticides',
      type: 'fertilizer',
      address_preset: {
        guntur: 'Plot 42, Main Road near Rythu Bazaar, Guntur, AP',
        punjab: 'Bazaar Line Road near Grain Mandi, Amritsar, Punjab',
        shimla: 'Mall Road, near Municipal Office, Shimla, HP'
      },
      latOffset: 0.009,
      lngOffset: -0.007,
      phone: '+91 86322 41567',
      products: ['Mancozeb', 'Copper Oxychloride', 'Urea', 'DAP', 'NPK Complexes']
    },
    {
      id: 'shop-2',
      name: 'Rythu Agro Center & Protection Systems',
      type: 'pesticide',
      address_preset: {
        guntur: 'Opposite Gram Panchayat Office, Narakodur, Guntur Dist, AP',
        punjab: 'Opp. Cooperative Bank Junction, Rayya Block, Amritsar, Punjab',
        shimla: 'Totu Junction, near Fruit Mandi, Shimla, HP'
      },
      latOffset: -0.018,
      lngOffset: 0.014,
      phone: '+91 94402 81530',
      products: ['Mancozeb', 'Imidacloprid', 'Tebuconazole', 'Neem Seed Extract']
    },
    {
      id: 'shop-3',
      name: 'Green Agro Mart & Seeds',
      type: 'seed',
      address_preset: {
        guntur: 'Broadipet 4th Lane, Opp. Union Bank Complex, Guntur, AP',
        punjab: 'Circular Road, Near Golden Temple Gate, Amritsar, Punjab',
        shimla: 'Navbahar Road near HP University, Shimla, HP'
      },
      latOffset: 0.021,
      lngOffset: 0.019,
      phone: '+91 98481 23456',
      products: ['Tomato Seeds', 'Cotton Seeds', 'Trichoderma Viride Bio-Fungicide', 'Neem Seed Extract']
    },
    {
      id: 'shop-4',
      name: 'Agri Service & Innovation Center',
      type: 'service',
      address_preset: {
        guntur: 'Vikas Nagar Bypass Road, Near Highway Toll Plaza, Guntur, AP',
        punjab: 'GT Bypass Road, near Amritsar Toll Plaza, Punjab',
        shimla: 'Sanjauli Bypass Highway Road, Shimla, HP'
      },
      latOffset: 0.031,
      lngOffset: -0.025,
      phone: '+91 86322 44321',
      products: ['Soil Testing Kits', 'Spraying Accoutrements', 'Micro-nutrients', 'Copper Oxychloride']
    },
    {
      id: 'shop-5',
      name: 'Government Rythu Bharosa Kendra (RBK)',
      type: 'government',
      address_preset: {
        guntur: 'Agri Dept Community Hall Premises, Sector-B Ward, Guntur, AP',
        punjab: 'Main Krishi Vigyan Office, Ajnala Road, Amritsar, Punjab',
        shimla: 'Directorate of Agriculture Campus, Shimla, HP'
      },
      latOffset: -0.006,
      lngOffset: -0.008,
      phone: '+91 1800 425 1902',
      products: ['Subsidised Seeds', 'Soil Analysis Reports', 'Organic Compost', 'Trichoderma Viride Bio-Fungicide']
    }
  ];

  // Helper to resolve address based on current coordinates preset
  const getShopAddressObj = (shop: any) => {
    if (userLocation.lat === 31.6340 && userLocation.lng === 74.8723) {
      return shop.address_preset.punjab;
    } else if (userLocation.lat === 31.1048 && userLocation.lng === 77.1734) {
      return shop.address_preset.shimla;
    } else {
      return shop.address_preset.guntur;
    }
  };

  const symptomList = [
    'Yellowing margin patches on older leaves',
    'Dark brown spots with concentric ring borders',
    'White fuzzy mold powder on undersides of foliage',
    'Upward leaf curl and stunted height margins',
    'Orange-brown powdery spots appearing along veins',
    'Decaying or water-soaked rotting lesions'
  ];

  const toggleSymptom = (symptom: string) => {
    setSelectedSymptoms(prev => 
      prev.includes(symptom) 
        ? prev.filter(s => s !== symptom)
        : [...prev, symptom]
    );
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSimulateSelect = (type: string) => {
    setCropType(type);
    setSelectedSymptoms([]);
    
    // Auto populate symptoms to trigger appropriate result
    if (type === 'Tomato') {
      setSelectedSymptoms(['Dark brown spots with concentric ring borders', 'Yellowing margin patches on older leaves']);
    } else if (type === 'Wheat') {
      setSelectedSymptoms(['Orange-brown powdery spots appearing along veins']);
    } else if (type === 'Chilli') {
      setSelectedSymptoms(['Upward leaf curl and stunted height margins']);
    } else if (type === 'Potato') {
      setSelectedSymptoms(['Decaying or water-soaked rotting lesions', 'White fuzzy mold powder on undersides of foliage']);
    }
    setImage('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" fill="%23e2e8f0"/><text x="10" y="50" font-family="sans-serif" font-size="10" fill="%23475569">Simulated Leaf</text></svg>');
  };

  const handleScan = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const answer = await services.detectDisease(cropType, image, selectedSymptoms);
      setResult(answer);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setImage(null);
    setSelectedSymptoms([]);
    setResult(null);
  };

  return (
    <div className="space-y-8 font-sans">
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-100 pb-5">
        <div>
          <h2 className="text-xl font-bold text-slate-800">AI Crop Disease Pathology Scanner</h2>
          <p className="text-xs text-slate-500 font-medium mt-0.5">Upload leaves or submit structural visual reports to diagnose pathogens immediately via Gemini.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Pathology Input Box */}
        <form onSubmit={handleScan} className="lg:col-span-5 bg-white border border-slate-100 p-6 rounded-2xl shadow-sm space-y-5">
          <h3 className="text-sm font-bold text-slate-900 pb-3 border-b border-slate-100 flex items-center gap-1.5ClassName">
            <ShieldAlert className="w-4.5 h-4.5 text-emerald-600" />
            Field Report Parameters
          </h3>

          <div className="relative" ref={dropdownRef}>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-2">1. Select Target Crop</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-slate-400" />
              </div>
              <input
                type="text"
                placeholder="Search or select a crop..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setIsDropdownOpen(true);
                  setFocusedIndex(-1);
                }}
                onFocus={handleFocus}
                onKeyDown={handleKeyDown}
                className="w-full pl-9 pr-10 py-2.5 text-xs font-medium bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition shadow-sm placeholder:text-slate-400"
              />
              <button
                type="button"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 transition"
              >
                {isDropdownOpen ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* Suggestions Dropdown */}
            {isDropdownOpen && (
              <div className="absolute z-50 w-full mt-1.5 bg-white border border-slate-200 rounded-xl shadow-lg overflow-hidden max-h-64 flex flex-col">
                <div className="overflow-y-auto flex-1 max-h-56 scrollbar-thin">
                  {filteredSuggestions.length > 0 ? (
                    filteredSuggestions.map((crop, idx) => {
                      const isFocused = focusedIndex === idx;
                      const isSelected = cropType === crop;
                      return (
                        <button
                          key={crop}
                          type="button"
                          id={`crop-option-${idx}`}
                          onClick={() => handleSelectCrop(crop)}
                          onMouseEnter={() => setFocusedIndex(idx)}
                          className={`w-full text-left px-4 py-2 flex items-center justify-between text-xs font-semibold transition ${
                            isFocused 
                              ? 'bg-emerald-50 text-emerald-900 font-bold' 
                              : isSelected 
                              ? 'bg-slate-55 text-emerald-800 font-semibold' 
                              : 'text-slate-700 hover:bg-slate-50/50'
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <Sprout className={`w-3.5 h-3.5 ${isSelected ? 'text-emerald-600' : 'text-slate-400'}`} />
                            {highlightMatch(crop, searchQuery)}
                          </span>
                          {isSelected && (
                            <Check className="w-3.5 h-3.5 text-emerald-600 font-bold" />
                          )}
                        </button>
                      );
                    })
                  ) : (
                    <div className="p-4 text-center text-slate-405 text-xs font-medium">
                      No crop found.
                    </div>
                  )}
                </div>

                {/* Use custom crop option */}
                {trimmedQuery.length > 0 && !BUILT_IN_CROPS.some(c => c.toLowerCase() === trimmedQuery) && (
                  <button
                    type="button"
                    id={`crop-option-${filteredSuggestions.length}`}
                    onClick={() => handleSelectCrop(searchQuery)}
                    className={`w-full text-left px-4 py-2.5 text-xs font-semibold flex items-center gap-2 border-t border-slate-100 transition ${
                      focusedIndex === filteredSuggestions.length
                        ? 'bg-emerald-50 text-emerald-900 font-extrabold'
                        : 'text-emerald-700 hover:bg-slate-50'
                    }`}
                  >
                    <Plus className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                    <span>Use "{searchQuery}" anyway</span>
                  </button>
                )}
              </div>
            )}

            {/* Selected Crop Badge */}
            {cropType && (
              <div className="mt-2.5 p-3 bg-emerald-50 border border-emerald-200/65 rounded-xl text-xs font-semibold text-emerald-800 flex flex-col gap-1 w-full sm:w-fit transition-all duration-300">
                <span className="text-[10px] text-emerald-600 uppercase tracking-wider font-extrabold">Selected Crop:</span>
                <span className="flex items-center gap-1.5 text-sm font-black text-emerald-950">🌱 {cropType}</span>
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-2">2. Upload Leaf Spot Photo</label>
            {!image ? (
              <div className="border-2 border-dashed border-slate-200 hover:border-emerald-500/60 rounded-2xl p-6 text-center transition bg-slate-50/50">
                <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                <span className="text-[11px] block font-semibold text-slate-700">Drag leaf pic or click to browse</span>
                <span className="text-[10px] block text-slate-400 mt-1">Supports JPEG, PNG up to 5MB</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  id="leaf-uploader"
                />
                <label
                  htmlFor="leaf-uploader"
                  className="mt-3 inline-block bg-white hover:bg-slate-50 border border-slate-200 text-xs font-bold py-2 px-4 rounded-xl cursor-pointer transition"
                >
                  Browse Device File
                </label>
              </div>
            ) : (
              <div className="relative rounded-2xl border border-slate-200 p-2 bg-slate-50">
                <div className="w-full h-32 bg-slate-200 rounded-xl overflow-hidden flex items-center justify-center">
                  {image.startsWith('data:image/svg') ? (
                    <div className="text-center p-4">
                      <FileImage className="w-6 h-6 text-emerald-600 mx-auto mb-1" />
                      <span className="text-[10px] font-bold text-slate-500 block uppercase">Simulated leaf sample uploaded</span>
                    </div>
                  ) : (
                    <img src={image} alt="crop-leaf" className="w-full h-full object-cover" />
                  )}
                </div>
                <button
                  type="button"
                  onClick={handleClear}
                  className="absolute top-4 right-4 bg-slate-900/80 hover:bg-slate-900 text-white p-1.5 rounded-full transition"
                >
                  <XCircle className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-2">3. Mark Observed Symptoms (Optional)</label>
            <div className="space-y-2 max-h-40 overflow-y-auto border border-slate-100 p-3 rounded-xl bg-slate-50/30">
              {symptomList.map((symptom) => {
                const isChecked = selectedSymptoms.includes(symptom);
                return (
                  <label key={symptom} className="flex gap-2 text-xs text-slate-650 font-medium cursor-pointer py-1 border-b border-slate-50/50 last:border-0 hover:text-emerald-800">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleSymptom(symptom)}
                      className="rounded border-slate-200 text-emerald-600 focus:ring-emerald-500"
                    />
                    <span>{symptom}</span>
                  </label>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || (!image && selectedSymptoms.length === 0)}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-4 rounded-xl transition text-xs flex justify-center items-center gap-1 disabled:opacity-50"
          >
            {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : null}
            {loading ? 'Analyzing Plant Cells ...' : 'Scan Leaf & Get Pathology Diagnosis'}
          </button>
        </form>

        {/* Right Pathology Diagnosis Results */}
        <div className="lg:col-span-7 space-y-6">
          
          {loading && (
            <div className="bg-white border border-slate-100 rounded-2xl p-12 text-center space-y-4">
              <div className="w-8 h-8 rounded-full border-4 border-emerald-100 border-t-emerald-600 animate-spin mx-auto" />
              <h4 className="text-slate-800 font-bold text-sm">Pathologist artificial cells scoring running</h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                Evaluating plant leaf surface parameters, chlorosis, concentric rings, and mold spots...
              </p>
            </div>
          )}

          {!result && !loading && (
            <div className="bg-white border border-dashed border-slate-200 rounded-2xl p-12 text-center">
              <ShieldAlert className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <h4 className="text-slate-800 font-bold mb-1">Pathological diagnostics ready</h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                Choose a crop, mark symptoms or drop leaf photos, and launch AI scan to verify rusts, leaf spot curly viruses, and late blights.
              </p>
              
              <div className="mt-8 bg-slate-50 border border-slate-100 p-4 rounded-xl text-left">
                <span className="text-[10px] font-bold text-slate-400 block uppercase mb-2">Common crop simulations</span>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handleSimulateSelect('tomato')}
                    className="bg-white hover:bg-slate-100 text-[11px] text-slate-700 font-bold border border-slate-200 px-3 py-1.5 rounded-lg text-xs"
                  >
                    🍅 Tomato Early Blight
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSimulateSelect('wheat')}
                    className="bg-white hover:bg-slate-100 text-[11px] text-slate-700 font-bold border border-slate-200 px-3 py-1.5 rounded-lg text-xs"
                  >
                    🌾 Wheat Yellow Rust
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSimulateSelect('chilli')}
                    className="bg-white hover:bg-slate-100 text-[11px] text-slate-700 font-bold border border-slate-200 px-3 py-1.5 rounded-lg text-xs"
                  >
                    🌶️ Chilli Curly Leaf Virus
                  </button>
                </div>
              </div>
            </div>
          )}

          {result && !loading && (
            <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-6">
              <div className="flex border-b border-slate-100 pb-4 justify-between items-start">
                <div>
                  <span className="bg-red-50 text-red-800 border border-red-100 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase">
                    Pathological Report Detected
                  </span>
                  <h3 className="text-lg font-extrabold text-slate-900 mt-2">{result.detectedDisease}</h3>
                  <span className="text-[11px] block text-slate-400 font-semibold mt-0.5 uppercase">Crop: {result.cropType}</span>
                </div>
                
                {/* Confidence Gauge */}
                <div className="text-right">
                  <span className="text-[10px] text-slate-400 block font-bold uppercase leading-none">Confidence index</span>
                  <strong className="text-2xl font-black text-emerald-600 font-mono block mt-1">{result.confidenceScore}%</strong>
                </div>
              </div>

              {/* Detected Symptoms list */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5 leading-none">
                  <ClipboardList className="w-4 h-4 text-slate-500" />
                  Identified Cellular Symptoms
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {result.symptoms.map((sym, idx) => (
                    <div key={idx} className="flex gap-2.5 items-start p-3 bg-slate-55 border border-slate-100 rounded-xl">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-600 mt-1.5 flex-shrink-0" />
                      <span className="text-xs text-slate-750 font-medium leading-normal">{sym}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Treatments Panel split */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
                <div className="space-y-3.5">
                  <h4 className="text-xs font-bold text-rose-700 uppercase tracking-widest flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-rose-500" />
                    Immediate Treatment Protocols
                  </h4>
                  <div className="space-y-3">
                    {result.treatments.map((tr, idx) => (
                      <div key={idx} className="flex gap-2 text-xs leading-relaxed text-slate-600 font-medium">
                        <span className="bg-rose-50 text-rose-800 font-bold w-5 h-5 rounded flex-shrink-0 flex items-center justify-center font-mono">
                          {idx + 1}
                        </span>
                        <span>{tr}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3.5">
                  <h4 className="text-xs font-bold text-emerald-800 uppercase tracking-widest flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4 text-emerald-600" />
                    Preventive Safety Measures
                  </h4>
                  <div className="space-y-3">
                    {result.preventiveMeasures.map((pm, idx) => (
                      <div key={idx} className="flex gap-2 text-xs leading-relaxed text-slate-600 font-medium font-sans">
                        <span className="bg-emerald-50 text-emerald-800 font-bold w-5 h-5 rounded flex-shrink-0 flex items-center justify-center font-mono animate-pulse">
                          ✓
                        </span>
                        <span>{pm}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Micro scientist badge */}
              <div className="bg-slate-900 text-white rounded-2xl p-4 flex gap-4 items-center">
                <Sparkles className="w-8 h-8 text-emerald-400 p-2 bg-white/5 rounded-xl flex-shrink-0" />
                <div>
                  <h5 className="text-[11px] font-bold tracking-wider uppercase text-emerald-300">Google Gemini Pathology Guard</h5>
                  <p className="text-slate-300 text-[11px] leading-normal font-medium mt-0.5">
                    Report compiled automatically conformant to standard crop protection guidelines. Show this card to a registered agronomist to procure subsidised remedies.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* New Nearby Agro Centers Feature */}
          {result && !loading && (
            <div id="nearby-centers-section" className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm space-y-6 transition-all duration-300 mt-6">
              
              {/* Header section */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4 animate-fade-in">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-emerald-50 rounded-xl">
                    <Compass className="w-5 h-5 text-emerald-600 animate-[spin_10s_linear_infinite]" />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-slate-950">Nearby Fertilizer & Agro Centers</h3>
                    <p className="text-[11px] text-slate-500 font-semibold">Retrieve location and track dealer stock coordinates for recommended medicines.</p>
                  </div>
                </div>

                {/* Geolocation triggers */}
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={requestGeoLocation}
                    disabled={fetchingLatLng}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 font-bold hover:bg-emerald-50 hover:text-emerald-700 text-xs text-slate-700 rounded-xl transition disabled:opacity-55 cursor-pointer"
                  >
                    <MapPin className={`w-3.5 h-3.5 text-emerald-600 ${fetchingLatLng ? 'animate-bounce' : ''}`} />
                    {fetchingLatLng ? 'Locating GPS...' : '📍 Sync GPS Geolocation'}
                  </button>
                </div>
              </div>

              {/* Geolocation status warning feedback */}
              {geoErrorMsg && (
                <div className="p-3 bg-amber-50 border border-amber-100 rounded-xl text-[11px] text-amber-800 font-semibold flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                  <span>{geoErrorMsg}</span>
                </div>
              )}

              {/* Coordinates info tag banner */}
              <div className="p-3.5 bg-slate-55 border border-slate-100 rounded-xl flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-pulse flex-shrink-0" />
                  <span className="font-bold text-slate-700">Focal Coordinates:</span>
                  <span className="text-slate-600 font-semibold font-mono">{userLocation.label} ({userLocation.lat.toFixed(4)}, {userLocation.lng.toFixed(4)})</span>
                </div>
                
                {/* Manual agricultural sub preset triggers */}
                <div className="flex items-center gap-1 bg-white p-1 border border-slate-150 rounded-lg shadow-sm">
                  <span className="text-[10px] uppercase font-extrabold text-slate-400 px-1.5 select-none">Mandi Presets:</span>
                  <button
                    type="button"
                    onClick={() => applyPresetHub('guntur')}
                    className={`px-2.5 py-1 text-[10px] font-bold rounded-md transition ${userLocation.lat === 16.3067 ? 'bg-emerald-600 text-white shadow-sm' : 'hover:bg-slate-50 text-slate-600'}`}
                  >
                    Guntur Hub (AP)
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPresetHub('punjab')}
                    className={`px-2.5 py-1 text-[10px] font-bold rounded-md transition ${userLocation.lat === 31.6340 ? 'bg-emerald-600 text-white shadow-sm' : 'hover:bg-slate-50 text-slate-600'}`}
                  >
                    Punjab Wheat
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPresetHub('shimla')}
                    className={`px-2.5 py-1 text-[10px] font-bold rounded-md transition ${userLocation.lat === 31.1048 ? 'bg-emerald-600 text-white shadow-sm' : 'hover:bg-slate-50 text-slate-600'}`}
                  >
                    Shimla Orchards
                  </button>
                </div>
              </div>

              {/* Remedy recommendation display */}
              {(() => {
                const remedyRec = getProductRecommendations(result.detectedDisease);
                return (
                  <div className="bg-emerald-50/40 border border-emerald-100 p-4 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="space-y-1 max-w-xl">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800 uppercase tracking-widest leading-none">
                        <HeartPulse className="w-4 h-4 text-emerald-600" />
                        Treatment Recommendations
                      </div>
                      <p className="text-base font-extrabold text-slate-900">
                        Recommended Products: <span className="text-emerald-700 underline underline-offset-4">{remedyRec.products.join(', ')}</span>
                      </p>
                      <p className="text-xs text-slate-600 font-semibold leading-relaxed">
                        {remedyRec.description} Sourcing these active chemical protectants terminates pathogen expansion instantly.
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 flex-shrink-0">
                      {remedyRec.products.map((prod) => (
                        <div key={prod} className="bg-white border border-emerald-100 shadow-sm px-3 py-1.5 rounded-xl flex items-center gap-1.5 text-[11px] font-bold text-slate-800">
                          <Check className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 font-black" />
                          <span>{prod}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}

              {/* Map & Dealers split layout */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                
                {/* Visual SVG Map */}
                <div className="lg:col-span-5 space-y-3">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-500 uppercase tracking-wide">
                    <span className="flex items-center gap-1"><MapIcon className="w-3.5 h-3.5 text-slate-400" /> Interactive Radar Map</span>
                    <span className="font-mono text-[10px] text-emerald-600 tracking-wide">Dynamic Nodes</span>
                  </div>

                  <div className="relative">
                    <svg viewBox="0 0 320 220" className="w-full bg-slate-950 rounded-2xl overflow-hidden border border-slate-900 shadow-inner relative select-none">
                      {/* Compass background grid lines */}
                      <g stroke="#1e293b" strokeWidth="1" strokeDasharray="3,3" opacity="0.6">
                        <line x1="20" y1="110" x2="300" y2="110" />
                        <line x1="160" y1="20" x2="160" y2="200" />
                      </g>

                      {/* Distance threshold circles */}
                      <g stroke="#334155" fill="none" strokeWidth="1" opacity="0.4">
                        <circle cx="160" cy="110" r="45" strokeDasharray="2,2" />
                        <circle cx="160" cy="110" r="90" strokeDasharray="2,2" />
                        <circle cx="160" cy="110" r="135" strokeDasharray="2,2" />
                      </g>

                      {/* Direction overlays */}
                      <text x="160" y="15" textAnchor="middle" fill="#475569" className="text-[8px] font-extrabold font-mono uppercase tracking-wider">N</text>
                      <text x="160" y="212" textAnchor="middle" fill="#475569" className="text-[8px] font-extrabold font-mono uppercase tracking-wider">S</text>
                      <text x="7" y="113" fill="#475569" className="text-[8px] font-extrabold font-mono uppercase tracking-wider">W</text>
                      <text x="306" y="113" fill="#475569" className="text-[8px] font-extrabold font-mono uppercase tracking-wider">E</text>

                      {/* Distance descriptors */}
                      <text x="160" y="85" textAnchor="middle" fill="#475569" className="text-[8px] font-mono font-bold">1.5 km</text>
                      <text x="160" y="40" textAnchor="middle" fill="#475569" className="text-[8px] font-mono font-bold">3.0 km</text>
                      <text x="160" y="20" textAnchor="middle" fill="#475569" className="text-[8px] font-mono font-bold">4.5 km</text>

                      {/* Core target - Farmers site */}
                      <g>
                        <circle cx="160" cy="110" r="12" className="fill-emerald-500/10 animate-pulse" />
                        <circle cx="160" cy="110" r="7" className="fill-emerald-500/25 animate-ping" />
                        <circle cx="160" cy="110" r="4" fill="#059669" />
                        <text x="160" y="126" textAnchor="middle" fill="#059669" className="text-[8px] font-extrabold uppercase font-sans tracking-tight">Your Farm</text>
                      </g>

                      {/* Dealers locations plotted with custom coordinates scale */}
                      {baseAgroCenters.map((shop) => {
                        const shopLat = userLocation.lat + shop.latOffset;
                        const shopLng = userLocation.lng + shop.lngOffset;
                        const distance = calculateDistance(userLocation.lat, userLocation.lng, shopLat, shopLng);
                        
                        // Map coordinates relative to current center
                        const x = 160 + (shop.lngOffset / 0.035) * 125;
                        const y = 110 - (shop.latOffset / 0.035) * 90;

                        const remedyRec = getProductRecommendations(result.detectedDisease);
                        const stocksProduct = shop.products.some(p => remedyRec.products.includes(p));
                        
                        const isSelected = selectedShopId === shop.id;
                        const isHovered = hoveredShopId === shop.id;

                        // Standard types themes mapping
                        let displayColor = '#0ea5e9'; // Blue Seeds/Service
                        if (stocksProduct) {
                          displayColor = '#10b981'; // Green active remedy!
                        } else if (shop.type === 'government') {
                          displayColor = '#8b5cf6'; // Purple government
                        } else if (shop.type === 'pesticide') {
                          displayColor = '#f43f5e'; // Rose pesticides
                        }

                        return (
                          <g 
                            key={shop.id}
                            className="cursor-pointer"
                            onClick={() => setSelectedShopId(shop.id)}
                            onMouseEnter={() => setHoveredShopId(shop.id)}
                            onMouseLeave={() => setHoveredShopId(null)}
                          >
                            {(isSelected || isHovered) && (
                              <circle cx={x} cy={y} r={stocksProduct ? 13 : 10} className="fill-none animate-pulse" stroke={displayColor} strokeWidth="1.5" />
                            )}
                            <circle cx={x} cy={y} r={stocksProduct ? 7 : 5} fill={displayColor} stroke="#ffffff" strokeWidth="1" />
                            {stocksProduct && <circle cx={x} cy={y} r="2.5" fill="#ffffff" />}
                            <text x={x + 9} y={y + 3} fill={isSelected ? '#ffffff' : '#cbd5e1'} className={`text-[8px] font-bold ${isSelected ? 'font-black scale-105' : 'opacity-70 font-medium'}`}>
                              {shop.name.split(' ')[0]}
                            </text>
                          </g>
                        );
                      })}

                      {/* Popover Bubble overlay relative */}
                      {(() => {
                        const activeShop = baseAgroCenters.find(sh => sh.id === (hoveredShopId || selectedShopId));
                        if (!activeShop) return null;

                        const xLoc = 160 + (activeShop.lngOffset / 0.035) * 125;
                        const yLoc = 110 - (activeShop.latOffset / 0.035) * 90;

                        const remedyRec = getProductRecommendations(result.detectedDisease);
                        const stockedMatches = activeShop.products.filter(p => remedyRec.products.some(rProd => p.toLowerCase().includes(rProd.toLowerCase())));
                        const distance = calculateDistance(userLocation.lat, userLocation.lng, userLocation.lat + activeShop.latOffset, userLocation.lng + activeShop.lngOffset);

                        const cardX = xLoc > 160 ? xLoc - 135 : xLoc + 12;
                        const cardY = yLoc > 110 ? yLoc - 75 : yLoc + 12;

                        return (
                          <g transform={`translate(${Math.max(10, Math.min(175, cardX))}, ${Math.max(10, Math.min(135, cardY))})`}>
                            <rect width="135" height="68" rx="8" fill="#1e293b" stroke="#334155" strokeWidth="1" className="shadow-lg" />
                            <text x="8" y="14" fill="#f8fafc" className="text-[8.5px] font-black">{activeShop.name.slice(0, 24)}..</text>
                            <text x="8" y="24" fill="#38bdf8" className="text-[7px] font-semibold uppercase">{activeShop.type} • {distance} km away</text>

                            {stockedMatches.length > 0 ? (
                              <g>
                                <rect x="6" y="29" width="123" height="11" rx="3" fill="#10b981" fillOpacity="0.15" />
                                <text x="10" y="37" fill="#34d399" className="text-[7.5px] font-extrabold">
                                  ✓ In Stock: {stockedMatches.join(', ')}
                                </text>
                              </g>
                            ) : (
                              <text x="8" y="37" fill="#94a3b8" className="text-[7px] italic font-medium">Offers general seeds & fertilizers</text>
                            )}

                            <text x="8" y="56" fill="#94a3b8" className="text-[7px] font-semibold">📞 {activeShop.phone}</text>
                          </g>
                        );
                      })()}
                    </svg>

                    {/* legend block */}
                    <div className="absolute bottom-2 left-2 right-2 bg-slate-900/95 border border-slate-800 rounded-lg p-2 flex flex-wrap items-center justify-between text-[8px] gap-2">
                      <span className="text-slate-400 font-bold uppercase text-[7px]">Legend:</span>
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
                        <span className="text-slate-300 font-medium">Stocks Remedies</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#f43f5e]" />
                        <span className="text-slate-300 font-medium">Pesticides Shop</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#8b5cf6]" />
                        <span className="text-slate-300 font-medium">Government (RBK)</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* RIGHT COLUMN: Directory list */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">Available Centers Directory</span>
                    
                    <div className="flex flex-wrap gap-1 p-0.5 bg-slate-100 rounded-xl">
                      {[
                        { id: 'all', name: 'All' },
                        { id: 'fertilizer', name: 'Fertilizers/Pesticides' },
                        { id: 'seed', name: 'Seeds' },
                        { id: 'government', name: 'Govt (RBK)' }
                      ].map((cat) => (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => {
                            setActiveCategoryFilter(cat.id);
                            setSelectedShopId(null);
                          }}
                          className={`px-2.5 py-1 text-[10px] font-bold rounded-lg transition ${activeCategoryFilter === cat.id ? 'bg-slate-900 text-white shadow-sm' : 'hover:bg-slate-50 text-slate-500'}`}
                        >
                          {cat.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Scrollable list indices */}
                  <div className="space-y-3 max-h-[310px] overflow-y-auto pr-1">
                    {(() => {
                      const unfiltered = baseAgroCenters.map(shop => {
                        const shopLat = userLocation.lat + shop.latOffset;
                        const shopLng = userLocation.lng + shop.lngOffset;
                        const distance = calculateDistance(userLocation.lat, userLocation.lng, shopLat, shopLng);
                        return { ...shop, distance };
                      }).sort((a, b) => a.distance - b.distance);

                      const filtered = unfiltered.filter(shop => {
                        if (activeCategoryFilter === 'all') return true;
                        if (activeCategoryFilter === 'fertilizer') return shop.type === 'fertilizer' || shop.type === 'pesticide';
                        if (activeCategoryFilter === 'seed') return shop.type === 'seed' || shop.type === 'service';
                        if (activeCategoryFilter === 'government') return shop.type === 'government';
                        return true;
                      });

                      if (filtered.length === 0) {
                        return (
                          <div className="p-8 text-center bg-slate-50 border border-dashed border-slate-200 rounded-xl">
                            <Compass className="w-8 h-8 text-slate-300 mx-auto mb-2 animate-bounce" />
                            <p className="text-xs text-slate-500 font-bold">No centers match this category filter.</p>
                          </div>
                        );
                      }

                      return filtered.map((shop) => {
                        const isSelected = selectedShopId === shop.id;
                        const address = getShopAddressObj(shop);
                        
                        const remedyRec = getProductRecommendations(result.detectedDisease);
                        const stockedMedicines = shop.products.filter(p => remedyRec.products.some(rProd => p.toLowerCase().includes(rProd.toLowerCase())));
                        
                        return (
                          <div
                            key={shop.id}
                            className={`p-4 rounded-2xl border text-left transition-all duration-300 cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                              isSelected 
                                ? 'bg-emerald-50/40 border-emerald-505 ring-2 ring-emerald-500/10' 
                                : 'bg-white border-slate-100 hover:border-slate-300'
                            }`}
                            onClick={() => setSelectedShopId(shop.id)}
                          >
                            <div className="space-y-1.5">
                              {/* Metadata indicators */}
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase ${
                                  shop.type === 'government' ? 'bg-violet-50 text-violet-700 border border-violet-100 font-semibold' :
                                  shop.type === 'seed' ? 'bg-emerald-50 text-emerald-800 border border-emerald-100 font-semibold' :
                                  'bg-amber-50 text-amber-800 border border-amber-100 font-semibold'
                                }`}>
                                  {shop.type === 'government' ? 'Government Office' : 
                                   shop.type === 'seed' ? 'Seeds Depot' : 
                                   shop.type === 'pesticide' ? 'Pesticides Shop' : 'Fertilizer Shop'}
                                </span>
                                
                                <span className="bg-slate-100 text-slate-700 font-extrabold text-[10px] px-2 py-0.5 rounded-md">
                                  📍 {shop.distance} km
                                </span>
                                
                                {stockedMedicines.length > 0 && (
                                  <span className="bg-emerald-600 text-white font-extrabold text-[9px] px-2.5 py-0.5 rounded-full uppercase tracking-wider animate-pulse">
                                    Matches Diagnosis
                                  </span>
                                )}
                              </div>

                              {/* Shop title */}
                              <h4 className="text-sm font-extrabold text-slate-900 leading-tight">
                                {shop.name}
                              </h4>

                              {/* Shop Address */}
                              <p className="text-xs text-slate-500 font-semibold leading-relaxed max-w-sm">
                                {address}
                              </p>

                              {/* Match stock summary */}
                              {stockedMedicines.length > 0 ? (
                                <div className="pt-1 flex flex-wrap items-center gap-1 bg-transparent">
                                  <span className="text-[10px] uppercase font-bold text-emerald-700">Available:</span>
                                  {stockedMedicines.map(m => (
                                    <span key={m} className="bg-emerald-50 border border-emerald-250 text-emerald-800 font-bold text-[10px] px-2 py-0.5 rounded-md flex items-center gap-1 mt-0.5">
                                      <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                                      {m}
                                    </span>
                                  ))}
                                </div>
                              ) : (
                                <p className="text-[10px] text-slate-400 italic"> stocks high quality certified crop growth enhancers and organic seeds.</p>
                              )}
                            </div>

                            {/* Contact actions */}
                            <div className="flex md:flex-col gap-2 flex-shrink-0">
                              <a
                                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${shop.name} ${address}`)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 md:flex-initial py-2 px-3 border border-slate-200 hover:border-slate-300 text-slate-700 font-bold text-[11px] rounded-xl flex items-center justify-center gap-1 transition bg-white"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                                Maps Directions
                              </a>

                              <a
                                href={`tel:${shop.phone}`}
                                className="flex-1 md:flex-initial py-2 px-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] rounded-xl flex items-center justify-center gap-1 transition shadow-sm"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <Phone className="w-3.5 h-3.5" />
                                Call Shop
                              </a>
                            </div>
                          </div>
                        );
                      });
                    })()}
                  </div>
                </div>

              </div>

            </div>
          )}
        </div>
      </div>
    </div>
  );
}
