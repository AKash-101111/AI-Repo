import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { 
  Stethoscope, 
  Users, 
  FileText, 
  Shield, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Search,
  UserPlus,
  Calendar,
  Download,
  Eye,
  Edit,
  Share2
} from "lucide-react";

interface DoctorIntegrationProps {
  language: string;
}

export function DoctorIntegration({ language }: DoctorIntegrationProps) {
  const [selectedPatient, setSelectedPatient] = useState<string | null>(null);
  const isEnglish = language === 'en';

  const text = {
    title: isEnglish ? 'Doctor Portal' : 'डॉक्टर पोर्टल',
    patients: isEnglish ? 'My Patients' : 'मेरे मरीज़',
    emr: isEnglish ? 'EMR Integration' : 'EMR एकीकरण',
    prescriptions: isEnglish ? 'Prescription Validation' : 'नुस्खा मान्यता',
    access: isEnglish ? 'Secure Access' : 'सुरक्षित पहुंच'
  };

  // Mock patient data
  const patients = [
    {
      id: '1',
      name: 'Sarah Johnson',
      age: 45,
      lastVisit: '2024-01-15',
      condition: 'Diabetes Type 2',
      status: 'Stable',
      riskLevel: 'Medium',
      nextAppointment: '2024-01-30'
    },
    {
      id: '2', 
      name: 'Michael Chen',
      age: 62,
      lastVisit: '2024-01-12',
      condition: 'Hypertension',
      status: 'Monitoring',
      riskLevel: 'High',
      nextAppointment: '2024-01-25'
    },
    {
      id: '3',
      name: 'Emma Williams',
      age: 38,
      lastVisit: '2024-01-10',
      condition: 'Hyperlipidemia',
      status: 'Improving',
      riskLevel: 'Low',
      nextAppointment: '2024-02-01'
    },
    {
      id: '4',
      name: 'Robert Davis',
      age: 55,
      lastVisit: '2024-01-08',
      condition: 'CAD',
      status: 'Critical',
      riskLevel: 'High',
      nextAppointment: '2024-01-20'
    }
  ];

  // EMR systems
  const emrSystems = [
    { name: 'Epic MyChart', status: 'Connected', lastSync: '2024-01-15 09:30 AM' },
    { name: 'Cerner PowerChart', status: 'Connected', lastSync: '2024-01-15 09:15 AM' },
    { name: 'Allscripts', status: 'Pending', lastSync: 'Never' },
    { name: 'athenahealth', status: 'Error', lastSync: '2024-01-14 08:45 PM' }
  ];

  // Recent prescriptions needing validation
  const prescriptions = [
    {
      patient: 'Sarah Johnson',
      medication: 'Metformin XR 1000mg',
      prescriber: 'Dr. Smith',
      date: '2024-01-15',
      status: 'Pending Validation',
      interactions: 0
    },
    {
      patient: 'Michael Chen',
      medication: 'Amlodipine 10mg',
      prescriber: 'Dr. Johnson',
      date: '2024-01-14',
      status: 'Validated',
      interactions: 1
    },
    {
      patient: 'Emma Williams', 
      medication: 'Atorvastatin 40mg',
      prescriber: 'Dr. Williams',
      date: '2024-01-12',
      status: 'Flag Required',
      interactions: 2
    }
  ];

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">{text.title}</h1>
        <div className="flex items-center space-x-2">
          <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
            <Shield className="w-3 h-3 mr-1" />
            HIPAA Compliant
          </Badge>
          <Button variant="outline" size="sm">
            <UserPlus className="w-4 h-4 mr-2" />
            Add Patient
          </Button>
        </div>
      </div>

      <Tabs defaultValue="patients" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="patients" className="flex items-center space-x-2">
            <Users className="w-4 h-4" />
            <span>{text.patients}</span>
          </TabsTrigger>
          <TabsTrigger value="emr" className="flex items-center space-x-2">
            <FileText className="w-4 h-4" />
            <span>{text.emr}</span>
          </TabsTrigger>
          <TabsTrigger value="prescriptions" className="flex items-center space-x-2">
            <Stethoscope className="w-4 h-4" />
            <span>{text.prescriptions}</span>
          </TabsTrigger>
          <TabsTrigger value="access" className="flex items-center space-x-2">
            <Shield className="w-4 h-4" />
            <span>{text.access}</span>
          </TabsTrigger>
        </TabsList>

        {/* Patient Management */}
        <TabsContent value="patients" className="space-y-6">
          <div className="flex items-center space-x-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search patients by name, condition, or ID..."
                className="pl-10"
              />
            </div>
            <Button variant="outline">
              <Calendar className="w-4 h-4 mr-2" />
              Schedule
            </Button>
          </div>

          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Patient</TableHead>
                    <TableHead>Age</TableHead>
                    <TableHead>Condition</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Risk Level</TableHead>
                    <TableHead>Last Visit</TableHead>
                    <TableHead>Next Appointment</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {patients.map((patient) => (
                    <TableRow key={patient.id} className="cursor-pointer hover:bg-gray-50">
                      <TableCell className="font-medium">{patient.name}</TableCell>
                      <TableCell>{patient.age}</TableCell>
                      <TableCell>{patient.condition}</TableCell>
                      <TableCell>
                        <Badge variant={patient.status === 'Critical' ? 'destructive' : 'default'}>
                          {patient.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge 
                          variant={patient.riskLevel === 'High' ? 'destructive' : patient.riskLevel === 'Medium' ? 'secondary' : 'default'}
                          className={
                            patient.riskLevel === 'High' ? 'bg-red-100 text-red-800 hover:bg-red-100' :
                            patient.riskLevel === 'Medium' ? 'bg-orange-100 text-orange-800 hover:bg-orange-100' :
                            'bg-green-100 text-green-800 hover:bg-green-100'
                          }
                        >
                          {patient.riskLevel}
                        </Badge>
                      </TableCell>
                      <TableCell>{patient.lastVisit}</TableCell>
                      <TableCell>{patient.nextAppointment}</TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            <Eye className="w-3 h-3" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit className="w-3 h-3" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* EMR Integration */}
        <TabsContent value="emr" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {emrSystems.map((system, index) => (
              <Card key={index} className="relative">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>{system.name}</span>
                    <Badge 
                      variant={system.status === 'Connected' ? 'default' : system.status === 'Pending' ? 'secondary' : 'destructive'}
                      className={
                        system.status === 'Connected' ? 'bg-green-100 text-green-800 hover:bg-green-100' :
                        system.status === 'Pending' ? 'bg-yellow-100 text-yellow-800 hover:bg-yellow-100' :
                        'bg-red-100 text-red-800 hover:bg-red-100'
                      }
                    >
                      {system.status === 'Connected' && <CheckCircle className="w-3 h-3 mr-1" />}
                      {system.status === 'Error' && <AlertCircle className="w-3 h-3 mr-1" />}
                      {system.status === 'Pending' && <Clock className="w-3 h-3 mr-1" />}
                      {system.status}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Last Sync:</span>
                      <span className="font-medium">{system.lastSync}</span>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm" className="flex-1">
                        {system.status === 'Connected' ? 'Sync Now' : 'Connect'}
                      </Button>
                      <Button variant="outline" size="sm">
                        <Download className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Data Sync Status */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Sync Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-green-800">Patient records synchronized</p>
                    <p className="text-xs text-green-600">Epic MyChart • 15 records • 2 minutes ago</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                  <FileText className="w-5 h-5 text-blue-600" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-blue-800">Lab results imported</p>
                    <p className="text-xs text-blue-600">Cerner PowerChart • 8 results • 5 minutes ago</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-red-50 rounded-lg">
                  <AlertCircle className="w-5 h-5 text-red-600" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-red-800">Sync failed</p>
                    <p className="text-xs text-red-600">athenahealth • Connection timeout • 10 minutes ago</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Prescription Validation */}
        <TabsContent value="prescriptions" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Pending Prescription Validations</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Patient</TableHead>
                    <TableHead>Medication</TableHead>
                    <TableHead>Prescriber</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Interactions</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {prescriptions.map((prescription, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{prescription.patient}</TableCell>
                      <TableCell>{prescription.medication}</TableCell>
                      <TableCell>{prescription.prescriber}</TableCell>
                      <TableCell>{prescription.date}</TableCell>
                      <TableCell>
                        {prescription.interactions > 0 ? (
                          <Badge variant="destructive" className="bg-red-100 text-red-800 hover:bg-red-100">
                            <AlertCircle className="w-3 h-3 mr-1" />
                            {prescription.interactions}
                          </Badge>
                        ) : (
                          <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            None
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        <Badge 
                          variant={
                            prescription.status === 'Validated' ? 'default' : 
                            prescription.status === 'Flag Required' ? 'destructive' : 'secondary'
                          }
                          className={
                            prescription.status === 'Validated' ? 'bg-green-100 text-green-800 hover:bg-green-100' :
                            prescription.status === 'Flag Required' ? 'bg-red-100 text-red-800 hover:bg-red-100' :
                            'bg-yellow-100 text-yellow-800 hover:bg-yellow-100'
                          }
                        >
                          {prescription.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            <Eye className="w-3 h-3 mr-1" />
                            Review
                          </Button>
                          {prescription.status === 'Pending Validation' && (
                            <Button size="sm" className="bg-green-600 hover:bg-green-700">
                              <CheckCircle className="w-3 h-3 mr-1" />
                              Approve
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Secure Access */}
        <TabsContent value="access" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Shield className="w-5 h-5 text-green-600" />
                  <span>Access Permissions</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="text-sm font-medium">Patient Records Access</p>
                      <p className="text-xs text-gray-500">View and modify patient data</p>
                    </div>
                    <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Granted
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="text-sm font-medium">Prescription Authority</p>
                      <p className="text-xs text-gray-500">Create and modify prescriptions</p>
                    </div>
                    <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Granted
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="text-sm font-medium">Lab Results Access</p>
                      <p className="text-xs text-gray-500">View diagnostic results</p>
                    </div>
                    <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Granted
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Session Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Login Time:</span>
                    <span className="font-medium">Jan 15, 2024 8:30 AM</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Session Duration:</span>
                    <span className="font-medium">2h 15m</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">IP Address:</span>
                    <span className="font-medium">192.168.1.101</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Device:</span>
                    <span className="font-medium">Chrome/Windows</span>
                  </div>
                </div>
                <Button variant="outline" className="w-full">
                  <Share2 className="w-4 h-4 mr-2" />
                  Export Session Log
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}