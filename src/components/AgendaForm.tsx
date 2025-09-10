import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { CalendarIcon, Save, ArrowLeft } from 'lucide-react';

interface AgendaFormProps {
  onSave: (agenda: any) => void;
  onCancel: () => void;
  editAgenda?: any;
}

const divisions = [
  'Sekretariat',
  'Bidang Informasi dan Komunikasi Publik',
  'Bidang Aplikasi Informatika',
  'Bidang Penyelenggaraan e-Government',
  'Bidang Statistik dan Persandian'
];

const allStaff = [
  { id: 1, name: 'Budi Santoso', division: 'Sekretariat' },
  { id: 2, name: 'Siti Rahayu', division: 'Bidang Informasi dan Komunikasi Publik' },
  { id: 3, name: 'Ahmad Fauzi', division: 'Bidang Aplikasi Informatika' },
  { id: 4, name: 'Dewi Lestari', division: 'Bidang Penyelenggaraan e-Government' },
  { id: 5, name: 'Eko Prasetyo', division: 'Bidang Statistik dan Persandian' },
  { id: 6, name: 'Maya Sari', division: 'Sekretariat' },
  { id: 7, name: 'Rizki Pratama', division: 'Bidang Aplikasi Informatika' },
  { id: 8, name: 'Andi Wijaya', division: 'Bidang Informasi dan Komunikasi Publik' }
];

export function AgendaForm({ onSave, onCancel, editAgenda }: AgendaFormProps) {
  const [formData, setFormData] = useState({
    title: editAgenda?.title || '',
    description: editAgenda?.description || '',
    date: editAgenda?.date || '',
    time: editAgenda?.time || '',
    location: editAgenda?.location || '',
    participantType: editAgenda?.participantType || 'all',
    selectedDivisions: editAgenda?.selectedDivisions || [],
    selectedParticipants: editAgenda?.selectedParticipants || [],
    priority: editAgenda?.priority || 'medium',
    status: editAgenda?.status || 'pending'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    let participants = [];
    
    if (formData.participantType === 'all') {
      participants = allStaff;
    } else if (formData.participantType === 'division') {
      participants = allStaff.filter(staff => 
        formData.selectedDivisions.includes(staff.division)
      );
    } else {
      participants = allStaff.filter(staff => 
        formData.selectedParticipants.includes(staff.id)
      );
    }

    const agendaData = {
      id: editAgenda?.id || Date.now(),
      ...formData,
      participants,
      createdAt: editAgenda?.createdAt || new Date().toISOString()
    };

    onSave(agendaData);
  };

  const handleDivisionChange = (division: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      selectedDivisions: checked 
        ? [...prev.selectedDivisions, division]
        : prev.selectedDivisions.filter(d => d !== division)
    }));
  };

  const handleParticipantChange = (participantId: number, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      selectedParticipants: checked 
        ? [...prev.selectedParticipants, participantId]
        : prev.selectedParticipants.filter(id => id !== participantId)
    }));
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <Button variant="ghost" onClick={onCancel} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Kembali
        </Button>
        <h1 className="text-2xl font-semibold text-gray-900">
          {editAgenda ? 'Edit Agenda' : 'Buat Agenda Baru'}
        </h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Detail Agenda</CardTitle>
          <CardDescription>
            Isi informasi lengkap untuk agenda yang akan dibuat
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="title">Judul Agenda*</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  placeholder="Contoh: Rapat Koordinasi Bulanan"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="priority">Prioritas</Label>
                <Select value={formData.priority} onValueChange={(value) => setFormData({...formData, priority: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Rendah</SelectItem>
                    <SelectItem value="medium">Sedang</SelectItem>
                    <SelectItem value="high">Tinggi</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Deskripsi</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                placeholder="Deskripsi detail agenda..."
                rows={3}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date">Tanggal*</Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="time">Waktu*</Label>
                <Input
                  id="time"
                  type="time"
                  value={formData.time}
                  onChange={(e) => setFormData({...formData, time: e.target.value})}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="location">Lokasi*</Label>
                <Input
                  id="location"
                  value={formData.location}
                  onChange={(e) => setFormData({...formData, location: e.target.value})}
                  placeholder="Ruang Rapat A"
                  required
                />
              </div>
            </div>

            <div className="space-y-4">
              <Label>Peserta Agenda*</Label>
              <RadioGroup
                value={formData.participantType}
                onValueChange={(value) => setFormData({...formData, participantType: value})}
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="all" id="all" />
                  <Label htmlFor="all">Semua Staff</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="division" id="division" />
                  <Label htmlFor="division">Berdasarkan Bidang</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="individual" id="individual" />
                  <Label htmlFor="individual">Pilih Individual</Label>
                </div>
              </RadioGroup>

              {formData.participantType === 'division' && (
                <div className="mt-4 space-y-3">
                  <Label>Pilih Bidang:</Label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {divisions.map((division) => (
                      <div key={division} className="flex items-center space-x-2">
                        <Checkbox
                          id={division}
                          checked={formData.selectedDivisions.includes(division)}
                          onCheckedChange={(checked) => handleDivisionChange(division, checked as boolean)}
                        />
                        <Label htmlFor={division} className="text-sm">{division}</Label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {formData.participantType === 'individual' && (
                <div className="mt-4 space-y-3">
                  <Label>Pilih Peserta:</Label>
                  <div className="max-h-48 overflow-y-auto border rounded-md p-3 space-y-2">
                    {allStaff.map((staff) => (
                      <div key={staff.id} className="flex items-center space-x-2">
                        <Checkbox
                          id={`staff-${staff.id}`}
                          checked={formData.selectedParticipants.includes(staff.id)}
                          onCheckedChange={(checked) => handleParticipantChange(staff.id, checked as boolean)}
                        />
                        <Label htmlFor={`staff-${staff.id}`} className="text-sm">
                          {staff.name} - {staff.division}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-end space-x-2 pt-4">
              <Button type="button" variant="outline" onClick={onCancel}>
                Batal
              </Button>
              <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                <Save className="w-4 h-4 mr-2" />
                {editAgenda ? 'Update Agenda' : 'Simpan Agenda'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}