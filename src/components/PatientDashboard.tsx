import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Switch } from "./ui/switch";
import { Calendar } from "./ui/calendar";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import { 
  Activity, 
  Bell, 
  Calendar as CalendarIcon, 
  TrendingUp, 
  Heart, 
  Droplet,
  Weight,
  Cloud,
  Download,
  Eye,
  Pill,
  Clock,
  CheckCircle2
} from "lucide-react";

interface PatientDashboardProps {
  language: string;
}

export function PatientDashboard({ language }: PatientDashboardProps) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const isEnglish = language === 'en';

  const text = {
    title: isEnglish ? 'Patient Dashboard' : 'मरीज़ डैशबोर्ड',
    healthTrends: isEnglish ? 'Health Trends' : 'स्वास्थ्य रुझान',
    reminders: isEnglish ? 'Medicine Reminders' : 'दवा अनुस्मारक',
    records: isEnglish ? 'Medical Records' : 'चिकित्सा रिकॉर्ड',
    vitals: isEnglish ? 'Latest Vitals' : 'नवीनतम महत्वपूर्ण संकेत',
  };

  // Health trends data
  const healthTrends = [
    { month: 'Jan', bp_systolic: 140, bp_diastolic: 90, weight: 185, glucose: 98, cholesterol: 220 },
    { month: 'Feb', bp_systolic: 135, bp_diastolic: 88, weight: 183, glucose: 95, cholesterol: 225 },
    { month: 'Mar', bp_systolic: 132, bp_diastolic: 85, weight: 180, glucose: 92, cholesterol: 240 },
    { month: 'Apr', bp_systolic: 128, bp_diastolic: 82, weight: 178, glucose: 90, cholesterol: 245 },
    { month: 'May', bp_systolic: 125, bp_diastolic: 80, weight: 175, glucose: 88, cholesterol: 235 },
    { month: 'Jun', bp_systolic: 122, bp_diastolic: 78, weight: 172, glucose: 85, cholesterol: 220 },
  ];

  // Medication reminders
  const medicationReminders = [
    { time: '08:00 AM', medicine: 'Metformin 500mg', taken: true, next: false },
    { time: '12:00 PM', medicine: 'Metformin 500mg', taken: true, next: false },
    { time: '06:00 PM', medicine: 'Lisinopril 10mg', taken: false, next: true },
    { time: '10:00 PM', medicine: 'Atorvastatin 20mg', taken: false, next: false },
  ];

  // Medical records
  const medicalRecords = [
    {
      date: '2024-01-15',
      type: 'Lab Report',
      doctor: 'Dr. Smith',
      summary: 'Complete Blood Count, Lipid Panel',
      status: 'Normal'
    },
    {
      date: '2024-01-10', 
      type: 'Prescription',
      doctor: 'Dr. Johnson',
      summary: 'Diabetes medication adjustment',
      status: 'Active'
    },
    {
      date: '2024-01-05',
      type: 'Consultation',
      doctor: 'Dr. Williams',
      summary: 'Cardiology follow-up',
      status: 'Completed'
    },
    {
      date: '2023-12-20',
      type: 'Imaging',
      doctor: 'Dr. Brown',
      summary: 'Chest X-ray',
      status: 'Normal'
    }
  ];

  // Latest vitals
  const latestVitals = [
    { metric: 'Blood Pressure', value: '125/78', unit: 'mmHg', status: 'Good', trend: 'down', color: 'green' },
    { metric: 'Heart Rate', value: '72', unit: 'bpm', status: 'Normal', trend: 'stable', color: 'green' },
    { metric: 'Weight', value: '172', unit: 'lbs', status: 'Improving', trend: 'down', color: 'green' },
    { metric: 'Blood Glucose', value: '85', unit: 'mg/dL', status: 'Excellent', trend: 'down', color: 'green' },
    { metric: 'Cholesterol', value: '220', unit: 'mg/dL', status: 'Borderline', trend: 'up', color: 'orange' }
  ];

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">{text.title}</h1>
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <Bell className="w-4 h-4 text-gray-600" />
            <span className="text-sm text-gray-600">Notifications</span>
            <Switch 
              checked={notificationsEnabled} 
              onCheckedChange={setNotificationsEnabled}
            />
          </div>
        </div>
      </div>

      {/* Latest Vitals Overview */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {latestVitals.map((vital, index) => (
          <Card key={index} className="relative overflow-hidden">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div className={`p-2 rounded-lg ${
                  vital.color === 'green' ? 'bg-green-100' : 'bg-orange-100'
                }`}>
                  {vital.metric === 'Blood Pressure' && <Heart className={`w-4 h-4 ${vital.color === 'green' ? 'text-green-600' : 'text-orange-600'}`} />}
                  {vital.metric === 'Heart Rate' && <Activity className={`w-4 h-4 ${vital.color === 'green' ? 'text-green-600' : 'text-orange-600'}`} />}
                  {vital.metric === 'Weight' && <Weight className={`w-4 h-4 ${vital.color === 'green' ? 'text-green-600' : 'text-orange-600'}`} />}
                  {vital.metric === 'Blood Glucose' && <Droplet className={`w-4 h-4 ${vital.color === 'green' ? 'text-green-600' : 'text-orange-600'}`} />}
                  {vital.metric === 'Cholesterol' && <TrendingUp className={`w-4 h-4 ${vital.color === 'green' ? 'text-green-600' : 'text-orange-600'}`} />}
                </div>
                <TrendingUp className={`w-4 h-4 ${
                  vital.trend === 'down' ? 'text-green-500 rotate-180' : 
                  vital.trend === 'up' ? 'text-red-500' : 'text-gray-400'
                }`} />
              </div>
              <div className="space-y-1">
                <p className="text-2xl font-bold text-gray-800">{vital.value}</p>
                <p className="text-xs text-gray-500">{vital.unit}</p>
                <p className="text-sm text-gray-600">{vital.metric}</p>
                <Badge variant="outline" className={`text-xs ${
                  vital.color === 'green' ? 'text-green-700 border-green-300' : 'text-orange-700 border-orange-300'
                }`}>
                  {vital.status}
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Health Trends Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              <span>{text.healthTrends}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={healthTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="bp_systolic" stroke="#ef4444" strokeWidth={2} name="Systolic BP" />
                <Line type="monotone" dataKey="weight" stroke="#8b5cf6" strokeWidth={2} name="Weight" />
                <Line type="monotone" dataKey="glucose" stroke="#10b981" strokeWidth={2} name="Glucose" />
                <Line type="monotone" dataKey="cholesterol" stroke="#f59e0b" strokeWidth={2} name="Cholesterol" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Medicine Reminders */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Pill className="w-5 h-5 text-green-600" />
              <span>{text.reminders}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {medicationReminders.map((reminder, index) => (
              <div key={index} className={`flex items-center space-x-3 p-3 rounded-lg border ${
                reminder.next ? 'bg-blue-50 border-blue-200' : 
                reminder.taken ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'
              }`}>
                <div className={`p-2 rounded-full ${
                  reminder.taken ? 'bg-green-100' : reminder.next ? 'bg-blue-100' : 'bg-gray-100'
                }`}>
                  {reminder.taken ? (
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                  ) : (
                    <Clock className={`w-4 h-4 ${reminder.next ? 'text-blue-600' : 'text-gray-400'}`} />
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-800">{reminder.time}</p>
                  <p className="text-xs text-gray-600">{reminder.medicine}</p>
                </div>
                {reminder.next && (
                  <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Next</Badge>
                )}
              </div>
            ))}
            
            <Button className="w-full mt-4 bg-green-600 hover:bg-green-700">
              <Bell className="w-4 h-4 mr-2" />
              Set All Reminders
            </Button>
          </CardContent>
        </Card>

        {/* Calendar */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CalendarIcon className="w-5 h-5 text-purple-600" />
              <span>Appointments</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              className="rounded-md"
            />
            <div className="mt-4 space-y-2">
              <div className="text-sm text-gray-600 p-2 bg-blue-50 rounded">
                <strong>Today:</strong> Blood pressure check
              </div>
              <div className="text-sm text-gray-600 p-2 bg-green-50 rounded">
                <strong>Tomorrow:</strong> Cardiology follow-up
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Medical Records */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Cloud className="w-5 h-5 text-cyan-600" />
                <span>{text.records}</span>
              </div>
              <Button variant="outline" size="sm">
                <Eye className="w-4 h-4 mr-2" />
                View All
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {medicalRecords.slice(0, 4).map((record, index) => (
              <div key={index} className="border-l-4 border-l-blue-500 bg-white p-3 rounded-r-lg shadow-sm">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="text-sm font-medium text-gray-800">{record.type}</h4>
                    <p className="text-xs text-gray-500">{record.date}</p>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {record.status}
                  </Badge>
                </div>
                <p className="text-xs text-gray-600 mb-1">{record.summary}</p>
                <p className="text-xs text-blue-600">{record.doctor}</p>
              </div>
            ))}
            
            <Button variant="outline" className="w-full mt-3">
              <Download className="w-4 h-4 mr-2" />
              Export Records
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}