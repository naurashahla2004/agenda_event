import { Calendar, Clock, Users, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

interface DashboardProps {
  user: any;
  agendas: any[];
  onPageChange: (page: string) => void;
}

export function Dashboard({ user, agendas, onPageChange }: DashboardProps) {
  const today = new Date().toISOString().split('T')[0];
  const todayAgendas = agendas.filter(agenda => agenda.date === today);
  const upcomingAgendas = agendas.filter(agenda => agenda.date > today).slice(0, 5);
  const totalAgendas = agendas.length;
  const completedAgendas = agendas.filter(agenda => agenda.status === 'completed').length;

  const stats = [
    {
      title: "Total Agenda",
      value: totalAgendas,
      description: "Semua agenda",
      icon: Calendar,
      color: "bg-blue-500"
    },
    {
      title: "Agenda Hari Ini",
      value: todayAgendas.length,
      description: "Yang perlu dihadiri",
      icon: Clock,
      color: "bg-green-500"
    },
    {
      title: "Agenda Selesai",
      value: completedAgendas,
      description: "Sudah terlaksana",
      icon: Users,
      color: "bg-purple-500"
    },
    {
      title: "Pending",
      value: totalAgendas - completedAgendas,
      description: "Belum selesai",
      icon: AlertCircle,
      color: "bg-orange-500"
    }
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Selamat datang, {user.username}</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <div className={`${stat.color} p-2 rounded-md`}>
                <stat.icon className="w-4 h-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Aksi Cepat</CardTitle>
          <CardDescription>Kelola agenda dengan mudah</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          <Button onClick={() => onPageChange('agenda')} className="bg-blue-600 hover:bg-blue-700">
            <Calendar className="w-4 h-4 mr-2" />
            Buat Agenda Baru
          </Button>
          <Button variant="outline" onClick={() => onPageChange('agenda')}>
            <Users className="w-4 h-4 mr-2" />
            Lihat Semua Agenda
          </Button>
        </CardContent>
      </Card> 

      {/* Today's Agenda */}
      <Card>
        <CardHeader>
          <CardTitle>Agenda Hari Ini</CardTitle>
          <CardDescription>{new Date().toLocaleDateString('id-ID', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}</CardDescription>
        </CardHeader>
        <CardContent>
          {todayAgendas.length === 0 ? (
            <p className="text-gray-500 text-center py-4">Tidak ada agenda hari ini</p>
          ) : (
            <div className="space-y-3">
              {todayAgendas.map((agenda) => (
                <div key={agenda.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                  <div>
                    <h4 className="font-medium">{agenda.title}</h4>
                    <p className="text-sm text-gray-600">{agenda.time} - {agenda.location}</p>
                  </div>
                  <Badge variant={agenda.status === 'completed' ? 'default' : 'secondary'}>
                    {agenda.status === 'completed' ? 'Selesai' : 'Pending'}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Upcoming Agenda */}
      <Card>
        <CardHeader>
          <CardTitle>Agenda Mendatang</CardTitle>
          <CardDescription>5 agenda terdekat</CardDescription>
        </CardHeader>
        <CardContent>
          {upcomingAgendas.length === 0 ? (
            <p className="text-gray-500 text-center py-4">Tidak ada agenda mendatang</p>
          ) : (
            <div className="space-y-3">
              {upcomingAgendas.map((agenda) => (
                <div key={agenda.id} className="flex items-center justify-between p-3 border rounded-md">
                  <div>
                    <h4 className="font-medium">{agenda.title}</h4>
                    <p className="text-sm text-gray-600">
                      {new Date(agenda.date).toLocaleDateString('id-ID')} - {agenda.time}
                    </p>
                    <p className="text-sm text-gray-500">{agenda.location}</p>
                  </div>
                  <Badge variant="outline">
                    {agenda.participants.length} peserta
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}