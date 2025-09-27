import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Alert, AlertDescription } from "./ui/alert";
import { 
  Brain, 
  Heart, 
  Activity, 
  AlertCircle, 
  CheckCircle, 
  TrendingUp,
  Calendar,
  User,
  Stethoscope,
  Clock,
  Target
} from "lucide-react";

interface DecisionSupportScreenProps {
  language: string;
}

export function DecisionSupportScreen({ language }: DecisionSupportScreenProps) {
  const isEnglish = language === 'en';

  const text = {
    title: isEnglish ? 'AI Decision Support' : 'AI निर्णय सहायता',
    riskAnalysis: isEnglish ? 'Risk Analysis' : 'जोखिम विश्लेषण',
    recommendations: isEnglish ? 'Recommendations' : 'सिफारिशें',
    followUp: isEnglish ? 'Suggested Follow-ups' : 'सुझाए गए अनुवर्ती परीक्षण',
    lifestyle: isEnglish ? 'Lifestyle Modifications' : 'जीवनशैली में बदलाव'
  };

  const riskFactors = [
    {
      category: "Cardiovascular Risk",
      risk: 75,
      status: "High",
      factors: ["High cholesterol", "Elevated blood pressure", "Family history"],
      color: "red"
    },
    {
      category: "Diabetes Risk", 
      risk: 45,
      status: "Moderate",
      factors: ["Pre-diabetic glucose levels", "Obesity", "Sedentary lifestyle"],
      color: "orange"
    },
    {
      category: "Kidney Disease Risk",
      risk: 60,
      status: "High", 
      factors: ["Elevated creatinine", "Diabetes", "Hypertension"],
      color: "red"
    },
    {
      category: "Overall Health Score",
      risk: 35,
      status: "Good",
      factors: ["Regular checkups", "Medication adherence"],
      color: "green"
    }
  ];

  const recommendations = [
    {
      type: "Immediate",
      icon: AlertCircle,
      color: "red",
      title: "Cardiology Consultation",
      description: "Schedule appointment within 2 weeks due to high cardiovascular risk",
      priority: "High"
    },
    {
      type: "Test",
      icon: Activity, 
      color: "blue",
      title: "Echocardiogram",
      description: "Assess heart function and structure",
      priority: "Medium"
    },
    {
      type: "Lifestyle",
      icon: Heart,
      color: "green", 
      title: "Cardiac Diet Plan",
      description: "Low sodium, Mediterranean-style diet recommended",
      priority: "High"
    },
    {
      type: "Monitoring",
      icon: TrendingUp,
      color: "purple",
      title: "Daily BP Monitoring", 
      description: "Track blood pressure twice daily for 2 weeks",
      priority: "Medium"
    }
  ];

  const followUpTests = [
    {
      test: "Lipid Panel",
      timeline: "6 weeks",
      reason: "Monitor cholesterol response to medication",
      doctor: "Cardiologist"
    },
    {
      test: "Kidney Function",
      timeline: "4 weeks", 
      reason: "Track creatinine and GFR progression",
      doctor: "Nephrologist"
    },
    {
      test: "HbA1c",
      timeline: "3 months",
      reason: "Long-term glucose control assessment", 
      doctor: "Endocrinologist"
    },
    {
      test: "Stress Test",
      timeline: "2 months",
      reason: "Evaluate cardiac function under stress",
      doctor: "Cardiologist"
    }
  ];

  const lifestyleChanges = [
    {
      category: "Diet",
      changes: ["Reduce sodium to <2g/day", "Increase omega-3 fatty acids", "Limit refined sugars"],
      impact: "High"
    },
    {
      category: "Exercise", 
      changes: ["30 min moderate exercise 5x/week", "Include strength training 2x/week"],
      impact: "High"
    },
    {
      category: "Medications",
      changes: ["Take prescribed medications consistently", "Monitor for side effects"],
      impact: "Critical"
    },
    {
      category: "Monitoring",
      changes: ["Daily weight checks", "Weekly BP monitoring", "Regular glucose checks"],
      impact: "Medium"
    }
  ];

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">{text.title}</h1>
        <Button variant="outline" size="sm">
          <Brain className="w-4 h-4 mr-2" />
          Generate Report
        </Button>
      </div>

      {/* Risk Analysis */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Target className="w-5 h-5 text-red-600" />
            <span>{text.riskAnalysis}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {riskFactors.map((factor, index) => (
              <div key={index} className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium text-gray-800">{factor.category}</h3>
                  <Badge 
                    variant={factor.color === 'green' ? 'default' : 'destructive'}
                    className={
                      factor.color === 'green' 
                        ? 'bg-green-100 text-green-800 hover:bg-green-100'
                        : factor.color === 'orange'
                        ? 'bg-orange-100 text-orange-800 hover:bg-orange-100'
                        : 'bg-red-100 text-red-800 hover:bg-red-100'
                    }
                  >
                    {factor.status}
                  </Badge>
                </div>
                <Progress 
                  value={factor.risk} 
                  className={`h-3 ${
                    factor.color === 'green' ? '[&>div]:bg-green-500' :
                    factor.color === 'orange' ? '[&>div]:bg-orange-500' : '[&>div]:bg-red-500'
                  }`}
                />
                <div className="text-sm text-gray-600">
                  <p className="mb-1">Contributing factors:</p>
                  <ul className="list-disc list-inside space-y-1">
                    {factor.factors.map((f, i) => (
                      <li key={i}>{f}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Brain className="w-5 h-5 text-purple-600" />
            <span>{text.recommendations}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recommendations.map((rec, index) => (
              <Alert key={index} className="p-4">
                <rec.icon className={`h-5 w-5 text-${rec.color}-600`} />
                <div className="ml-3">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-gray-800">{rec.title}</h3>
                    <Badge variant={rec.priority === 'High' ? 'destructive' : 'secondary'}>
                      {rec.priority}
                    </Badge>
                  </div>
                  <AlertDescription className="text-gray-600">
                    {rec.description}
                  </AlertDescription>
                </div>
              </Alert>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Follow-up Tests */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-blue-600" />
              <span>{text.followUp}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {followUpTests.map((test, index) => (
              <div key={index} className="border-l-4 border-l-blue-500 bg-blue-50 p-4 rounded-r-lg">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-medium text-blue-900">{test.test}</h3>
                  <div className="flex items-center space-x-1 text-sm text-blue-700">
                    <Clock className="w-4 h-4" />
                    <span>{test.timeline}</span>
                  </div>
                </div>
                <p className="text-sm text-blue-800 mb-2">{test.reason}</p>
                <div className="flex items-center space-x-2 text-xs text-blue-600">
                  <Stethoscope className="w-3 h-3" />
                  <span>{test.doctor}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Lifestyle Modifications */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Heart className="w-5 h-5 text-green-600" />
              <span>{text.lifestyle}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {lifestyleChanges.map((category, index) => (
              <div key={index} className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium text-gray-800">{category.category}</h3>
                  <Badge 
                    variant={category.impact === 'Critical' ? 'destructive' : 'default'}
                    className={
                      category.impact === 'Critical' 
                        ? 'bg-red-100 text-red-800 hover:bg-red-100'
                        : category.impact === 'High'
                        ? 'bg-orange-100 text-orange-800 hover:bg-orange-100'
                        : 'bg-green-100 text-green-800 hover:bg-green-100'
                    }
                  >
                    {category.impact} Impact
                  </Badge>
                </div>
                <div className="space-y-2">
                  {category.changes.map((change, changeIndex) => (
                    <div key={changeIndex} className="flex items-start space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                      <span className="text-sm text-gray-700">{change}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}