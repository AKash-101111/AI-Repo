import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import { 
  Upload, 
  FileText, 
  AlertCircle, 
  CheckCircle, 
  TrendingUp, 
  TrendingDown,
  Brain,
  Download,
  Share2
} from "lucide-react";

interface MedicalReportScreenProps {
  language: string;
}

export function MedicalReportScreen({ language }: MedicalReportScreenProps) {
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);
  const isEnglish = language === 'en';

  const text = {
    title: isEnglish ? 'Medical Report Analysis' : 'चिकित्सा रिपोर्ट विश्लेषण',
    upload: isEnglish ? 'Upload Report (PDF/Image)' : 'रिपोर्ट अपलोड करें (PDF/छवि)',
    analyzing: isEnglish ? 'Analyzing with AI...' : 'AI के साथ विश्लेषण कर रहे हैं...',
    results: isEnglish ? 'Test Results' : 'परीक्षण परिणाम',
    insights: isEnglish ? 'AI Insights' : 'AI अंतर्दृष्टि',
    trends: isEnglish ? 'Health Trends' : 'स्वास्थ्य रुझान'
  };

  // Mock medical data
  const testResults = [
    { test: 'Hemoglobin', value: 12.5, unit: 'g/dL', normal: '12-15', status: 'normal' },
    { test: 'Total Cholesterol', value: 245, unit: 'mg/dL', normal: '<200', status: 'high' },
    { test: 'Blood Glucose', value: 98, unit: 'mg/dL', normal: '70-100', status: 'normal' },
    { test: 'Creatinine', value: 1.8, unit: 'mg/dL', normal: '0.6-1.2', status: 'high' },
    { test: 'Vitamin D', value: 18, unit: 'ng/mL', normal: '30-100', status: 'low' },
  ];

  const trendData = [
    { month: 'Jan', cholesterol: 220, glucose: 95, bp: 130 },
    { month: 'Feb', cholesterol: 225, glucose: 98, bp: 135 },
    { month: 'Mar', cholesterol: 240, glucose: 100, bp: 140 },
    { month: 'Apr', cholesterol: 245, glucose: 98, bp: 138 },
  ];

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadedFile(file.name);
    }
  };

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">{text.title}</h1>
        <div className="flex space-x-2">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button variant="outline" size="sm">
            <Share2 className="w-4 h-4 mr-2" />
            Share
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upload Section */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Upload className="w-5 h-5 text-blue-600" />
              <span>{text.upload}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors cursor-pointer">
              <input 
                type="file" 
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={handleFileUpload}
                className="hidden"
                id="file-upload"
              />
              <label htmlFor="file-upload" className="cursor-pointer">
                <FileText className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600">Click to upload or drag and drop</p>
                <p className="text-xs text-gray-500 mt-1">PDF, JPG, PNG up to 10MB</p>
              </label>
            </div>
            
            {uploadedFile && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                <div className="flex items-center space-x-2 mb-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-green-800">{uploadedFile}</span>
                </div>
                <div className="space-y-2">
                  <p className="text-xs text-green-700">{text.analyzing}</p>
                  <Progress value={85} className="h-2" />
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Results Table */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Brain className="w-5 h-5 text-purple-600" />
              <span>{text.results}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Test</TableHead>
                  <TableHead>Value</TableHead>
                  <TableHead>Normal Range</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {testResults.map((result, index) => (
                  <TableRow key={index}>
                    <TableCell>{result.test}</TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <span>{result.value} {result.unit}</span>
                        {result.status === 'high' && <TrendingUp className="w-4 h-4 text-red-500" />}
                        {result.status === 'low' && <TrendingDown className="w-4 h-4 text-orange-500" />}
                      </div>
                    </TableCell>
                    <TableCell className="text-gray-600">{result.normal}</TableCell>
                    <TableCell>
                      <Badge 
                        variant={result.status === 'normal' ? 'default' : 'destructive'}
                        className={
                          result.status === 'normal' 
                            ? 'bg-green-100 text-green-800 hover:bg-green-100' 
                            : result.status === 'high' 
                            ? 'bg-red-100 text-red-800 hover:bg-red-100'
                            : 'bg-orange-100 text-orange-800 hover:bg-orange-100'
                        }
                      >
                        {result.status === 'normal' && <CheckCircle className="w-3 h-3 mr-1" />}
                        {result.status !== 'normal' && <AlertCircle className="w-3 h-3 mr-1" />}
                        {result.status.toUpperCase()}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* Health Trends Chart */}
      <Card>
        <CardHeader>
          <CardTitle>{text.trends}</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="cholesterol" stroke="#ef4444" strokeWidth={2} name="Cholesterol" />
              <Line type="monotone" dataKey="glucose" stroke="#3b82f6" strokeWidth={2} name="Glucose" />
              <Line type="monotone" dataKey="bp" stroke="#10b981" strokeWidth={2} name="Blood Pressure" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* AI Insights */}
      <Card className="border-l-4 border-l-blue-500">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Brain className="w-5 h-5 text-blue-600" />
            <span>{text.insights}</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-red-800 mb-1">High Cholesterol Alert</h4>
                <p className="text-sm text-red-700">
                  Your cholesterol level (245 mg/dL) is significantly above normal. Consider dietary changes and consult your cardiologist.
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <AlertCircle className="w-5 h-5 text-orange-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-orange-800 mb-1">Kidney Function Concern</h4>
                <p className="text-sm text-orange-700">
                  Elevated creatinine (1.8 mg/dL) may indicate reduced kidney function. Follow up with nephrology recommended.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-blue-800 mb-1">Positive Trends</h4>
                <p className="text-sm text-blue-700">
                  Your blood glucose remains well-controlled. Continue current diabetes management plan.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}