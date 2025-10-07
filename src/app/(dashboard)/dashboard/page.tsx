"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Users, 
  FileText, 
  Package, 
  Calendar,
  TrendingUp,
  DollarSign,
  Clock,
  CheckCircle,
  AlertCircle,
  Plus
} from "lucide-react";

const stats = [
  {
    name: "Clientes Ativos",
    value: "24",
    change: "+12%",
    changeType: "positive",
    icon: Users,
  },
  {
    name: "Contratos Pendentes",
    value: "8",
    change: "+3",
    changeType: "neutral",
    icon: FileText,
  },
  {
    name: "Receita Mensal",
    value: "R$ 45.200",
    change: "+18%",
    changeType: "positive",
    icon: DollarSign,
  },
  {
    name: "Eventos Próximos",
    value: "12",
    change: "Esta semana",
    changeType: "neutral",
    icon: Calendar,
  },
];

const recentContracts = [
  {
    id: 1,
    client: "Maria Silva",
    event: "Casamento",
    date: "2024-02-15",
    status: "pending",
    value: "R$ 8.500",
  },
  {
    id: 2,
    client: "João Santos",
    event: "Aniversário 50 anos",
    date: "2024-02-20",
    status: "signed",
    value: "R$ 3.200",
  },
  {
    id: 3,
    client: "Empresa ABC",
    event: "Evento Corporativo",
    date: "2024-02-25",
    status: "sent",
    value: "R$ 12.000",
  },
];

const upcomingEvents = [
  {
    id: 1,
    client: "Ana Costa",
    event: "Casamento",
    date: "2024-01-28",
    time: "18:00",
    location: "Quinta do Sol",
  },
  {
    id: 2,
    client: "Pedro Lima",
    event: "Formatura",
    date: "2024-01-30",
    time: "19:30",
    location: "Hotel Elegance",
  },
  {
    id: 3,
    client: "Startup XYZ",
    event: "Lançamento de Produto",
    date: "2024-02-02",
    time: "20:00",
    location: "Centro de Convenções",
  },
];

const getStatusBadge = (status: string) => {
  switch (status) {
    case "pending":
      return <Badge variant="outline" className="text-yellow-600 border-yellow-600">Pendente</Badge>;
    case "signed":
      return <Badge variant="outline" className="text-green-600 border-green-600">Assinado</Badge>;
    case "sent":
      return <Badge variant="outline" className="text-blue-600 border-blue-600">Enviado</Badge>;
    default:
      return <Badge variant="outline">Desconhecido</Badge>;
  }
};

export default function DashboardPage() {
  return (
    <div className="bg-white min-h-screen">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600 mt-1">Visão geral do seu negócio de eventos</p>
          </div>
          <div className="flex gap-3">
            <Button className="bg-brand-gold hover:bg-brand-gold/90 text-black">
              <Plus className="h-4 w-4 mr-2" />
              Novo Cliente
            </Button>
            <Button variant="outline" className="border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-black">
              <Plus className="h-4 w-4 mr-2" />
              Novo Contrato
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.name} className="border-gray-200 hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                    <p className="text-2xl font-bold text-gray-900 mt-2">{stat.value}</p>
                    <p className={`text-sm mt-1 ${
                      stat.changeType === 'positive' ? 'text-green-600' : 'text-gray-500'
                    }`}>
                      {stat.change}
                    </p>
                  </div>
                  <div className="p-3 bg-brand-gold/10 rounded-lg">
                    <stat.icon className="h-6 w-6 text-brand-gold" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Contracts */}
          <Card className="border-gray-200">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg font-semibold text-gray-900">Contratos Recentes</CardTitle>
                  <CardDescription>Últimos contratos criados</CardDescription>
                </div>
                <Button variant="ghost" size="sm" className="text-brand-gold hover:text-brand-gold/80">
                  Ver todos
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentContracts.map((contract) => (
                <div key={contract.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="font-medium text-gray-900">{contract.client}</h4>
                      {getStatusBadge(contract.status)}
                    </div>
                    <p className="text-sm text-gray-600">{contract.event}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      <Calendar className="h-3 w-3 inline mr-1" />
                      {new Date(contract.date).toLocaleDateString('pt-BR')}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">{contract.value}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Upcoming Events */}
          <Card className="border-gray-200">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg font-semibold text-gray-900">Eventos Próximos</CardTitle>
                  <CardDescription>Próximos eventos na agenda</CardDescription>
                </div>
                <Button variant="ghost" size="sm" className="text-brand-gold hover:text-brand-gold/80">
                  Ver agenda
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {upcomingEvents.map((event) => (
                <div key={event.id} className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="p-2 bg-brand-gold/10 rounded-lg">
                    <Calendar className="h-4 w-4 text-brand-gold" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">{event.client}</h4>
                    <p className="text-sm text-gray-600">{event.event}</p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                      <span>
                        <Calendar className="h-3 w-3 inline mr-1" />
                        {new Date(event.date).toLocaleDateString('pt-BR')}
                      </span>
                      <span>
                        <Clock className="h-3 w-3 inline mr-1" />
                        {event.time}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{event.location}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">Ações Rápidas</CardTitle>
            <CardDescription>Acesse rapidamente as funcionalidades principais</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Button variant="outline" className="h-20 flex-col gap-2 border-gray-200 hover:border-brand-gold hover:text-brand-gold">
                <Users className="h-6 w-6" />
                <span>Cadastrar Cliente</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2 border-gray-200 hover:border-brand-gold hover:text-brand-gold">
                <FileText className="h-6 w-6" />
                <span>Criar Contrato</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2 border-gray-200 hover:border-brand-gold hover:text-brand-gold">
                <Package className="h-6 w-6" />
                <span>Montar Kit</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2 border-gray-200 hover:border-brand-gold hover:text-brand-gold">
                <Calendar className="h-6 w-6" />
                <span>Agendar Evento</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}