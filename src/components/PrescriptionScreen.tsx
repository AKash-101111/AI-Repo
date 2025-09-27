import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Alert, AlertDescription } from "./ui/alert";
import { Separator } from "./ui/separator";
import { 
  Upload, 
  Pill, 
  AlertTriangle, 
  Clock, 
  CheckCircle, 
  Camera,
  Scan,
  Shield,
  Info
} from "lucide-react";

interface PrescriptionScreenProps {
  language: string;
}

export function PrescriptionScreen({ language }: PrescriptionScreenProps) {
  const [scannedPrescription, setScannedPrescription] = useState(false);
  const isEnglish = language === 'en';

  const text = {
    title: isEnglish ? 'Prescription Analysis' : 'नुस्खा विश्लेषण',
    upload: isEnglish ? 'Upload Prescription' : 'नुस्खा अपलोड करें',
    scan: isEnglish ? 'Scan with Camera' : 'कैमरे से स्कैन करें',
    medicines: isEnglish ? 'Extracted Medicines' : 'निकाली गई दवाएं',
    interactions: isEnglish ? 'Drug Interactions' : 'दवा संयोजन',
    schedule: isEnglish ? 'Medication Schedule' : 'दवा अनुसूची'
  };

  // Mock prescription data
  const extractedMedicines = [
    {
      name: "Metformin",
      genericName: "Metformin Hydrochloride",
      dosage: "500mg",
      frequency: "Twice daily",
      duration: "30 days",
      instructions: "Take with meals",
      category: "Diabetes"
    },
    {
      name: "Lisinopril",
      genericName: "Lisinopril",
      dosage: "10mg",
      frequency: "Once daily",
      duration: "30 days",
      instructions: "Take in morning",
      category: "Blood Pressure"
    },
    {
      name: "Atorvastatin",
      genericName: "Atorvastatin Calcium",
      dosage: "20mg",
      frequency: "Once daily",
      duration: "30 days",
      instructions: "Take at bedtime",
      category: "Cholesterol"
    },
    {
      name: "Aspirin",
      genericName: "Acetylsalicylic Acid",
      dosage: "81mg",
      frequency: "Once daily",
      duration: "Ongoing",
      instructions: "Take with food",
      category: "Blood Thinner"
    }
  ];

  const interactions = [
    {
      drugs: ["Metformin", "Lisinopril"],
      severity: "Moderate",
      description: "May increase risk of lactic acidosis in patients with kidney problems",
      recommendation: "Monitor kidney function regularly"
    },
    {
      drugs: ["Atorvastatin", "Aspirin"],
      severity: "Minor",
      description: "Increased bleeding risk when combined",
      recommendation: "Monitor for unusual bleeding or bruising"
    }
  ];

  const schedule = [
    { time: "8:00 AM", medicines: ["Metformin 500mg", "Lisinopril 10mg", "Aspirin 81mg"] },
    { time: "12:00 PM", medicines: ["Metformin 500mg"] },
    { time: "10:00 PM", medicines: ["Atorvastatin 20mg"] }
  ];

  const handleScanPrescription = () => {
    setScannedPrescription(true);
  };

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">{text.title}</h1>
        <Button variant="outline" size="sm">
          <Shield className="w-4 h-4 mr-2" />
          Verify Authenticity
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upload Section */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Upload className="w-5 h-5 text-green-600" />
              <span>{text.upload}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-green-400 transition-colors cursor-pointer">
                <input 
                  type="file" 
                  accept=".jpg,.jpeg,.png,.pdf"
                  className="hidden"
                  id="prescription-upload"
                />
                <label htmlFor="prescription-upload" className="cursor-pointer">
                  <Scan className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Upload prescription image</p>
                  <p className="text-xs text-gray-500 mt-1">JPG, PNG, PDF up to 5MB</p>
                </label>
              </div>
              
              <Button 
                onClick={handleScanPrescription}
                variant="outline" 
                className="w-full border-2 border-green-200 hover:bg-green-50"
              >
                <Camera className="w-4 h-4 mr-2" />
                {text.scan}
              </Button>
            </div>
            
            {scannedPrescription && (
              <Alert className="bg-green-50 border-green-200">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-green-700">
                  Prescription scanned successfully. AI is extracting medicine information...
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        {/* Extracted Medicines */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Pill className="w-5 h-5 text-blue-600" />
              <span>{text.medicines}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {extractedMedicines.map((medicine, index) => (
                <div key={index} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="font-semibold text-gray-800">{medicine.name}</h3>
                        <Badge variant="outline" className="text-xs">
                          {medicine.category}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-1">{medicine.genericName}</p>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-500">Dosage: </span>
                          <span className="font-medium">{medicine.dosage}</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Frequency: </span>
                          <span className="font-medium">{medicine.frequency}</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Duration: </span>
                          <span className="font-medium">{medicine.duration}</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Instructions: </span>
                          <span className="font-medium">{medicine.instructions}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Drug Interactions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-orange-600" />
              <span>{text.interactions}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {interactions.map((interaction, index) => (
              <Alert key={index} className={
                interaction.severity === 'Moderate' 
                  ? 'bg-orange-50 border-orange-200' 
                  : 'bg-yellow-50 border-yellow-200'
              }>
                <AlertTriangle className={`h-4 w-4 ${
                  interaction.severity === 'Moderate' ? 'text-orange-600' : 'text-yellow-600'
                }`} />
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="font-semibold">{interaction.drugs.join(" + ")}</span>
                    <Badge variant={interaction.severity === 'Moderate' ? 'destructive' : 'secondary'}>
                      {interaction.severity}
                    </Badge>
                  </div>
                  <AlertDescription className="text-sm mb-2">
                    {interaction.description}
                  </AlertDescription>
                  <div className="flex items-center space-x-1 text-xs text-blue-700">
                    <Info className="w-3 h-3" />
                    <span>{interaction.recommendation}</span>
                  </div>
                </div>
              </Alert>
            ))}
          </CardContent>
        </Card>

        {/* Medication Schedule */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-blue-600" />
              <span>{text.schedule}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {schedule.map((slot, index) => (
              <div key={index}>
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-sm font-semibold text-blue-800">{slot.time}</span>
                  </div>
                  <div className="flex-1">
                    {slot.medicines.map((medicine, medIndex) => (
                      <div key={medIndex} className="flex items-center space-x-2 mb-1">
                        <Pill className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-700">{medicine}</span>
                      </div>
                    ))}
                  </div>
                </div>
                {index < schedule.length - 1 && <Separator className="my-4" />}
              </div>
            ))}
            
            <Button className="w-full mt-4 bg-green-600 hover:bg-green-700">
              <CheckCircle className="w-4 h-4 mr-2" />
              Set Medication Reminders
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}