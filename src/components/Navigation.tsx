import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { 
  Activity, 
  FileText, 
  Pill, 
  Brain, 
  User, 
  Stethoscope, 
  MapPin, 
  Moon, 
  Sun,
  Globe,
  ChevronDown,
  Menu
} from "lucide-react";

interface NavigationProps {
  activeScreen: string;
  setActiveScreen: (screen: string) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  language: string;
  setLanguage: (lang: string) => void;
}

export function Navigation({ 
  activeScreen, 
  setActiveScreen, 
  darkMode, 
  setDarkMode,
  language,
  setLanguage 
}: NavigationProps) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Activity, color: 'text-cyan-600' },
    { id: 'reports', label: 'Medical Reports', icon: FileText, color: 'text-blue-600' },
    { id: 'prescriptions', label: 'Prescriptions', icon: Pill, color: 'text-green-600' },
    { id: 'decisions', label: 'AI Insights', icon: Brain, color: 'text-purple-600' },
    { id: 'doctor', label: 'Doctor Portal', icon: Stethoscope, color: 'text-emerald-600' },
    { id: 'maps', label: 'Find Care', icon: MapPin, color: 'text-red-600' },
  ];

  const getCurrentScreenLabel = () => {
    const current = navItems.find(item => item.id === activeScreen);
    return current ? current.label : 'Dashboard';
  };

  const getCurrentScreenIcon = () => {
    const current = navItems.find(item => item.id === activeScreen);
    return current ? current.icon : Activity;
  };

  return (
    <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between shadow-sm">
      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-green-500 rounded-lg flex items-center justify-center">
            <Activity className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-lg font-semibold text-gray-800">MedAI Pro</h1>
        </div>
        
        <div className="flex items-center space-x-4">
          {/* Current Screen Display */}
          <div className="flex items-center space-x-2 px-3 py-2 bg-blue-50 border border-blue-200 rounded-lg">
            {(() => {
              const CurrentIcon = getCurrentScreenIcon();
              return <CurrentIcon className="w-4 h-4 text-blue-600" />;
            })()}
            <span className="text-blue-700 font-medium">{getCurrentScreenLabel()}</span>
          </div>

          {/* Features Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="flex items-center space-x-2">
                <Menu className="w-4 h-4" />
                <span>All Features</span>
                <ChevronDown className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56">
              {navItems.map((item) => (
                <DropdownMenuItem
                  key={item.id}
                  onClick={() => setActiveScreen(item.id)}
                  className={`flex items-center space-x-3 cursor-pointer ${
                    activeScreen === item.id ? 'bg-blue-50 text-blue-700' : ''
                  }`}
                >
                  <item.icon className={`w-4 h-4 ${activeScreen === item.id ? 'text-blue-600' : item.color}`} />
                  <span>{item.label}</span>
                  {activeScreen === item.id && (
                    <div className="ml-auto w-2 h-2 bg-blue-600 rounded-full"></div>
                  )}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <div className="flex items-center space-x-3">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
          className="flex items-center space-x-1"
        >
          <Globe className="w-4 h-4" />
          <span className="text-sm">{language === 'en' ? 'EN' : 'हि'}</span>
        </Button>
        
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </Button>
        
        <div className="flex items-center space-x-2 pl-3 border-l">
          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-blue-600" />
          </div>
          <span className="text-sm text-gray-700">Dr. Sarah Wilson</span>
        </div>
      </div>
    </div>
  );
}