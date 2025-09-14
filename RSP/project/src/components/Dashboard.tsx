import React, { useState } from 'react';
import { 
  Utensils, 
  Recycle, 
  MapPin, 
  Clock, 
  Leaf, 
  Award, 
  TrendingUp,
  Camera,
  Scan,
  Star,
  Users,
  ChevronRight
} from 'lucide-react';

interface FeatureCardProps {
  title: string;
  icon: React.ReactNode;
  emoji: string;
  steps: string[];
  rewards: string[];
  stats: { label: string; value: string }[];
  gradient: string;
  isExpanded: boolean;
  onClick: () => void;
}

const FeatureCard: React.FC<FeatureCardProps> = ({
  title,
  icon,
  emoji,
  steps,
  rewards,
  stats,
  gradient,
  isExpanded,
  onClick
}) => (
  <div className={`${gradient} rounded-2xl p-6 mb-6 shadow-lg transform transition-all duration-300 ${
    isExpanded ? 'scale-105' : 'hover:scale-102'
  }`}>
    <div className="flex items-center justify-between mb-4 cursor-pointer" onClick={onClick}>
      <div className="flex items-center space-x-3">
        <div className="text-3xl">{emoji}</div>
        <h2 className="text-xl font-bold text-white">{title}</h2>
      </div>
      <ChevronRight className={`w-6 h-6 text-white transition-transform ${
        isExpanded ? 'rotate-90' : ''
      }`} />
    </div>
    
    {isExpanded && (
      <div className="space-y-4 animate-fade-in">
        <div className="bg-white/10 rounded-lg p-4">
          <h3 className="font-semibold text-white mb-3 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2" />
            Process Flow
          </h3>
          <div className="space-y-2">
            {steps.map((step, index) => (
              <div key={index} className="flex items-start text-white/90 text-sm">
                <span className="bg-white/20 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mr-3 mt-0.5">
                  {index + 1}
                </span>
                <span>{step}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="bg-white/10 rounded-lg p-4">
          <h3 className="font-semibold text-white mb-3 flex items-center">
            <Award className="w-5 h-5 mr-2" />
            Rewards & Impact
          </h3>
          <div className="grid grid-cols-1 gap-2">
            {rewards.map((reward, index) => (
              <div key={index} className="flex items-center text-white/90 text-sm">
                <Star className="w-4 h-4 mr-2 text-yellow-300" />
                <span>{reward}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-3">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white/10 rounded-lg p-3 text-center">
              <div className="text-lg font-bold text-white">{stat.value}</div>
              <div className="text-xs text-white/80">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    )}
  </div>
);

const Dashboard: React.FC = () => {
  const [expandedFeature, setExpandedFeature] = useState<string | null>(null);

  const toggleFeature = (featureId: string) => {
    setExpandedFeature(expandedFeature === featureId ? null : featureId);
  };

  const foodRescueSteps = [
    "Browse nearby restaurants with surplus food → Real-time availability within 2km radius",
    "Reserve and pay discounted price (50-70% off) → 30-minute pickup window guaranteed", 
    "Collect food and earn impact points → +25 points per meal + CO₂ tracking"
  ];

  const foodRescueRewards = [
    "Weekly meal rescue streaks unlock partner restaurant discounts",
    "Carbon footprint reduction tracking with monthly impact reports",
    "Community leaderboards and sustainability badges",
    "Exclusive access to premium rescue opportunities"
  ];

  const recyclingSteps = [
    "Scan item barcode or take photo for identification → AI identifies material type and recycling category",
    "Get personalized disposal instructions & location → Nearest recycling centers with real-time availability",
    "Log recycling action and receive eco-rewards → +15 points per item + material impact tracking"
  ];

  const recyclingRewards = [
    "Monthly recycling challenges with milestone rewards",
    "Waste diversion tracking showing environmental impact",
    "Educational recycling tips and sustainability content",
    "Sustainable product discounts and eco-friendly rewards"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-4">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-8 pt-8">
          <div className="flex items-center justify-center mb-3">
            <Leaf className="w-8 h-8 text-green-600 mr-2" />
            <h1 className="text-2xl font-bold text-gray-800">EcoConnect</h1>
          </div>
          <p className="text-green-600 font-medium tracking-wide">Rescue • Recycle • Reward</p>
          <div className="flex items-center justify-center mt-3 space-x-4 text-sm text-gray-600">
            <div className="flex items-center">
              <Users className="w-4 h-4 mr-1" />
              <span>2,847 members</span>
            </div>
            <div className="flex items-center">
              <Leaf className="w-4 h-4 mr-1 text-green-500" />
              <span>12.4 tons CO₂ saved</span>
            </div>
          </div>
        </div>

        {/* User Stats Bar */}
        <div className="bg-white rounded-xl p-4 mb-6 shadow-md">
          <div className="flex items-center justify-between">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">1,247</div>
              <div className="text-xs text-gray-500">Your Points</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">23</div>
              <div className="text-xs text-gray-500">Meals Rescued</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">89</div>
              <div className="text-xs text-gray-500">Items Recycled</div>
            </div>
          </div>
        </div>

        {/* Feature Cards */}
        <FeatureCard
          title="Food Rescue"
          icon={<Utensils className="w-6 h-6" />}
          emoji="🍽️"
          steps={foodRescueSteps}
          rewards={foodRescueRewards}
          stats={[
            { label: "Available Now", value: "12" },
            { label: "Avg Discount", value: "65%" },
            { label: "CO₂ Saved", value: "2.3kg" }
          ]}
          gradient="bg-gradient-to-br from-orange-500 to-red-500"
          isExpanded={expandedFeature === 'food-rescue'}
          onClick={() => toggleFeature('food-rescue')}
        />

        <FeatureCard
          title="Smart Recycling Hub"
          icon={<Recycle className="w-6 h-6" />}
          emoji="♻️"
          steps={recyclingSteps}
          rewards={recyclingRewards}
          stats={[
            { label: "Centers Near", value: "8" },
            { label: "Recognition Rate", value: "94%" },
            { label: "Waste Diverted", value: "15kg" }
          ]}
          gradient="bg-gradient-to-br from-green-500 to-teal-500"
          isExpanded={expandedFeature === 'recycling'}
          onClick={() => toggleFeature('recycling')}
        />

        {/* Quick Actions */}
        <div className="bg-white rounded-xl p-4 mb-6 shadow-md">
          <h3 className="font-semibold text-gray-800 mb-3">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center p-3 bg-orange-50 rounded-lg border border-orange-200 hover:bg-orange-100 transition-colors">
              <MapPin className="w-5 h-5 text-orange-600 mr-2" />
              <span className="text-sm text-orange-700">Find Food</span>
            </button>
            <button className="flex items-center justify-center p-3 bg-green-50 rounded-lg border border-green-200 hover:bg-green-100 transition-colors">
              <Camera className="w-5 h-5 text-green-600 mr-2" />
              <span className="text-sm text-green-700">Scan Item</span>
            </button>
          </div>
        </div>

        {/* Impact Summary */}
        <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-xl p-4 text-white text-center">
          <h3 className="font-semibold mb-2">Your Environmental Impact</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <div className="text-xl font-bold">4.7 kg</div>
              <div className="text-green-200">CO₂ Prevented</div>
            </div>
            <div>
              <div className="text-xl font-bold">28 kg</div>
              <div className="text-green-200">Waste Diverted</div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
        
        .hover\\:scale-102:hover {
          transform: scale(1.02);
        }
      `}</style>
    </div>
  );
};

export default Dashboard;