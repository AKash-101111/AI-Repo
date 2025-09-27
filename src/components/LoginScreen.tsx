import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Separator } from "./ui/separator";
import { Badge } from "./ui/badge";
import { 
  Activity, 
  Shield, 
  Fingerprint, 
  Smartphone,
  Lock,
  Eye,
  CheckCircle
} from "lucide-react";

interface LoginScreenProps {
  onLogin: () => void;
  language: string;
}

export function LoginScreen({ onLogin, language }: LoginScreenProps) {
  const isEnglish = language === 'en';
  
  const text = {
    title: isEnglish ? 'Welcome to MedAI Pro' : 'MedAI Pro में आपका स्वागत है',
    subtitle: isEnglish ? 'Secure medical analysis powered by AI' : 'AI द्वारा संचालित सुरक्षित चिकित्सा विश्लेषण',
    googleLogin: isEnglish ? 'Continue with Google' : 'Google के साथ जारी रखें',
    biometricLogin: isEnglish ? 'Use Biometric Login' : 'बायोमेट्रिक लॉगिन का उपयोग करें',
    email: isEnglish ? 'Email' : 'ईमेल',
    password: isEnglish ? 'Password' : 'पासवर्ड',
    signIn: isEnglish ? 'Sign In' : 'साइन इन करें',
    or: isEnglish ? 'OR' : 'या',
    features: {
      secure: isEnglish ? 'Bank-level Security' : 'बैंक स्तरीय सुरक्षा',
      hipaa: isEnglish ? 'HIPAA Compliant' : 'HIPAA अनुपालित',
      encrypted: isEnglish ? 'End-to-End Encryption' : 'एंड-टू-एंड एन्क्रिप्शन'
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo and Title */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-green-500 rounded-full mb-4 shadow-lg">
            <Activity className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">{text.title}</h1>
          <p className="text-gray-600">{text.subtitle}</p>
        </div>

        {/* Login Card */}
        <Card className="shadow-xl border-0">
          <CardHeader className="text-center pb-4">
            <CardTitle className="text-lg">Secure Login</CardTitle>
            <CardDescription>Choose your preferred login method</CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-4">
            {/* Google Login */}
            <Button 
              onClick={onLogin}
              className="w-full bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 shadow-sm"
              size="lg"
            >
              <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              {text.googleLogin}
            </Button>

            <Separator />

            {/* Biometric Login */}
            <Button 
              onClick={onLogin}
              variant="outline" 
              className="w-full border-2 border-green-200 hover:bg-green-50 text-green-700"
              size="lg"
            >
              <Fingerprint className="w-5 h-5 mr-2" />
              {text.biometricLogin}
            </Button>

            <div className="relative">
              <Separator />
              <span className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white px-2 text-xs text-gray-500">
                {text.or}
              </span>
            </div>

            {/* Email/Password Form */}
            <div className="space-y-3">
              <div>
                <Label htmlFor="email">{text.email}</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="doctor@hospital.com"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="password">{text.password}</Label>
                <Input 
                  id="password" 
                  type="password" 
                  className="mt-1"
                />
              </div>
              <Button onClick={onLogin} className="w-full bg-blue-600 hover:bg-blue-700" size="lg">
                <Lock className="w-4 h-4 mr-2" />
                {text.signIn}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Security Features */}
        <div className="mt-6 flex justify-center space-x-4">
          <Badge variant="secondary" className="flex items-center space-x-1 px-3 py-1">
            <Shield className="w-3 h-3" />
            <span className="text-xs">{text.features.secure}</span>
          </Badge>
          <Badge variant="secondary" className="flex items-center space-x-1 px-3 py-1">
            <CheckCircle className="w-3 h-3" />
            <span className="text-xs">{text.features.hipaa}</span>
          </Badge>
          <Badge variant="secondary" className="flex items-center space-x-1 px-3 py-1">
            <Eye className="w-3 h-3" />
            <span className="text-xs">{text.features.encrypted}</span>
          </Badge>
        </div>
      </div>
    </div>
  );
}