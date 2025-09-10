import { useState, useEffect } from 'react';
import { LoginPage } from './components/LoginPage';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { AgendaForm } from './components/AgendaForm';
import { AgendaTable } from './components/AgendaTable';
import { toast } from 'sonner';
import { Toaster } from './components/ui/sonner';

// Mock data for demonstration
const initialAgendas = [
  {
    id: 1,
    title: 'Rapat Koordinasi Bulanan',
    description: 'Rapat koordinasi rutin untuk evaluasi kinerja dan perencanaan bulan depan',
    date: '2025-09-15',
    time: '09:00',
    location: 'Ruang Rapat Utama',
    priority: 'high',
    status: 'pending',
    participantType: 'all',
    selectedDivisions: [],
    selectedParticipants: [],
    participants: [
      { id: 1, name: 'Budi Santoso', division: 'Sekretariat' },
      { id: 2, name: 'Siti Rahayu', division: 'Bidang Informasi dan Komunikasi Publik' },
      { id: 3, name: 'Ahmad Fauzi', division: 'Bidang Aplikasi Informatika' },
      { id: 4, name: 'Dewi Lestari', division: 'Bidang Penyelenggaraan e-Government' },
      { id: 5, name: 'Eko Prasetyo', division: 'Bidang Statistik dan Persandian' },
    ],
    createdAt: '2025-09-01T10:00:00Z'
  },
  {
    id: 2,
    title: 'Workshop Keamanan Siber',
    description: 'Pelatihan keamanan siber untuk seluruh staff IT',
    date: '2025-09-08',
    time: '13:30',
    location: 'Lab Komputer',
    priority: 'medium',
    status: 'completed',
    participantType: 'division',
    selectedDivisions: ['Bidang Aplikasi Informatika'],
    selectedParticipants: [],
    participants: [
      { id: 3, name: 'Ahmad Fauzi', division: 'Bidang Aplikasi Informatika' },
      { id: 7, name: 'Rizki Pratama', division: 'Bidang Aplikasi Informatika' },
    ],
    createdAt: '2025-08-25T14:00:00Z'
  },
  {
    id: 3,
    title: 'Presentasi Proposal e-Government',
    description: 'Presentasi proposal pengembangan sistem e-Government baru',
    date: '2025-09-10',
    time: '10:30',
    location: 'Ruang Presentasi',
    priority: 'high',
    status: 'in-progress',
    participantType: 'individual',
    selectedDivisions: [],
    selectedParticipants: [1, 4, 5],
    participants: [
      { id: 1, name: 'Budi Santoso', division: 'Sekretariat' },
      { id: 4, name: 'Dewi Lestari', division: 'Bidang Penyelenggaraan e-Government' },
      { id: 5, name: 'Eko Prasetyo', division: 'Bidang Statistik dan Persandian' },
    ],
    createdAt: '2025-09-02T09:00:00Z'
  },
  {
    id: 4,
    title: 'Evaluasi Website Kominfo',
    description: 'Review dan evaluasi kinerja website resmi Kominfo Tulungagung',
    date: '2025-09-12',
    time: '14:00',
    location: 'Ruang Meeting B',
    priority: 'low',
    status: 'pending',
    participantType: 'division',
    selectedDivisions: ['Bidang Informasi dan Komunikasi Publik', 'Bidang Aplikasi Informatika'],
    selectedParticipants: [],
    participants: [
      { id: 2, name: 'Siti Rahayu', division: 'Bidang Informasi dan Komunikasi Publik' },
      { id: 3, name: 'Ahmad Fauzi', division: 'Bidang Aplikasi Informatika' },
      { id: 7, name: 'Rizki Pratama', division: 'Bidang Aplikasi Informatika' },
      { id: 8, name: 'Andi Wijaya', division: 'Bidang Informasi dan Komunikasi Publik' },
    ],
    createdAt: '2025-09-05T11:00:00Z'
  }
];

export default function App() {
  const [user, setUser] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [agendas, setAgendas] = useState(initialAgendas);
  const [editingAgenda, setEditingAgenda] = useState<any>(null);
  const [notifications, setNotifications] = useState(0);

  // Calculate notifications (upcoming agendas in next 24 hours)
  useEffect(() => {
    if (user) {
      const now = new Date();
      const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
      
      const upcomingAgendas = agendas.filter(agenda => {
        const agendaDate = new Date(agenda.date + 'T' + agenda.time);
        return agendaDate >= now && agendaDate <= tomorrow && agenda.status === 'pending';
      });
      
      setNotifications(upcomingAgendas.length);
    }
  }, [agendas, user]);

  const handleLogin = (userType: 'admin' | 'user', userData: any) => {
    setUser(userData);
    setCurrentPage('dashboard');
    toast.success(`Selamat datang, ${userData.username}!`);
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('dashboard');
    setEditingAgenda(null);
    toast.info('Anda telah keluar dari sistem');
  };

  const handlePageChange = (page: string) => {
    setCurrentPage(page);
    setEditingAgenda(null);
  };

  const handleSaveAgenda = (agendaData: any) => {
    if (editingAgenda) {
      // Update existing agenda
      setAgendas(prev => prev.map(agenda => 
        agenda.id === agendaData.id ? agendaData : agenda
      ));
      toast.success('Agenda berhasil diperbarui!');
    } else {
      // Add new agenda
      setAgendas(prev => [...prev, agendaData]);
      toast.success('Agenda baru berhasil dibuat!');
    }
    
    setCurrentPage('agenda');
    setEditingAgenda(null);
  };

  const handleEditAgenda = (agenda: any) => {
    setEditingAgenda(agenda);
    setCurrentPage('form');
  };

  const handleDeleteAgenda = (id: number) => {
    setAgendas(prev => prev.filter(agenda => agenda.id !== id));
    toast.success('Agenda berhasil dihapus!');
  };

  const handleStatusChange = (id: number, status: string) => {
    setAgendas(prev => prev.map(agenda => 
      agenda.id === id ? { ...agenda, status } : agenda
    ));
    
    const statusMessage = status === 'completed' ? 'ditandai selesai' : 'statusnya diubah';
    toast.success(`Agenda berhasil ${statusMessage}!`);
  };

  const handleCreateNewAgenda = () => {
    setEditingAgenda(null);
    setCurrentPage('form');
  };

  const handleCancelForm = () => {
    setEditingAgenda(null);
    setCurrentPage('agenda');
  };

  // Show login page if user is not authenticated
  if (!user) {
    return (
      <>
        <LoginPage onLogin={handleLogin} />
        <Toaster />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        user={user}
        currentPage={currentPage}
        onPageChange={handlePageChange}
        onLogout={handleLogout}
        notifications={notifications}
      />
      
      <main className="min-h-[calc(100vh-64px)]">
        {currentPage === 'dashboard' && (
          <Dashboard
            user={user}
            agendas={agendas}
            onPageChange={handlePageChange}
          />
        )}
        
        {currentPage === 'agenda' && (
          <AgendaTable
            agendas={agendas}
            user={user}
            onEdit={handleEditAgenda}
            onDelete={handleDeleteAgenda}
            onStatusChange={handleStatusChange}
            onCreateNew={handleCreateNewAgenda}
          />
        )}
        
        {currentPage === 'form' && (
          <AgendaForm
            onSave={handleSaveAgenda}
            onCancel={handleCancelForm}
            editAgenda={editingAgenda}
          />
        )}
        
        {currentPage === 'users' && user.type === 'admin' && (
          <div className="p-6">
            <div className="bg-white rounded-lg shadow p-8 text-center">
              <h2 className="text-xl font-semibold mb-4">Kelola Pengguna</h2>
              <p className="text-gray-600 mb-4">
                Fitur manajemen pengguna akan tersedia dalam pengembangan selanjutnya.
              </p>
              <p className="text-sm text-gray-500">
                Fitur ini akan memungkinkan admin untuk menambah, mengedit, dan menghapus pengguna sistem.
              </p>
            </div>
          </div>
        )}
      </main>
      
      <Toaster />
    </div>
  );
}