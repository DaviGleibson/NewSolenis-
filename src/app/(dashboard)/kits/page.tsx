"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Package,
  Plus,
  Search,
  MoreHorizontal,
  Eye,
  Edit,
  Trash2,
  Copy,
  Share,
  DollarSign,
  ShoppingCart,
  Star,
  ExternalLink,
  Palette,
  Link as LinkIcon,
} from "lucide-react";

const kits = [
  {
    id: 1,
    name: "Kit Casamento Premium",
    description: "Pacote completo para casamentos de luxo com todos os serviços inclusos",
    price: "R$ 15.500,00",
    items: [
      "Decoração completa",
      "Buffet para 150 pessoas",
      "DJ profissional",
      "Fotografia e filmagem",
      "Cerimonial completo"
    ],
    status: "Ativo",
    sales: 8,
    views: 245,
    shareLink: "https://kits.solenis.com/casamento-premium",
    createdAt: "2024-01-10",
  },
  {
    id: 2,
    name: "Kit Aniversário Infantil",
    description: "Festa completa para crianças com animação e decoração temática",
    price: "R$ 3.200,00",
    items: [
      "Decoração temática",
      "Animação infantil",
      "Buffet infantil",
      "Bolo personalizado",
      "Lembrancinhas"
    ],
    status: "Ativo",
    sales: 12,
    views: 189,
    shareLink: "https://kits.solenis.com/aniversario-infantil",
    createdAt: "2024-01-08",
  },
  {
    id: 3,
    name: "Kit Formatura",
    description: "Celebração especial para formaturas com cerimônia e festa",
    price: "R$ 8.800,00",
    items: [
      "Cerimônia de formatura",
      "Decoração elegante",
      "Buffet executivo",
      "Fotografia profissional",
      "Música ambiente"
    ],
    status: "Rascunho",
    sales: 0,
    views: 23,
    shareLink: null,
    createdAt: "2024-01-15",
  },
];

export default function KitsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isNewKitOpen, setIsNewKitOpen] = useState(false);
  const [kitItems, setKitItems] = useState<string[]>([""]);

  const filteredKits = kits.filter(kit =>
    kit.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    kit.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addKitItem = () => {
    setKitItems([...kitItems, ""]);
  };

  const updateKitItem = (index: number, value: string) => {
    const newItems = [...kitItems];
    newItems[index] = value;
    setKitItems(newItems);
  };

  const removeKitItem = (index: number) => {
    setKitItems(kitItems.filter((_, i) => i !== index));
  };

  const copyShareLink = (link: string) => {
    navigator.clipboard.writeText(link);
    // You would typically show a toast notification here
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Kits de Serviços</h1>
          <p className="text-muted-foreground">
            Crie pacotes personalizáveis com links compartilháveis e pagamentos integrados
          </p>
        </div>
        <Dialog open={isNewKitOpen} onOpenChange={setIsNewKitOpen}>
          <DialogTrigger asChild>
            <Button className="bg-brand-gold hover:bg-brand-gold/90 text-brand-black">
              <Plus className="mr-2 h-4 w-4" />
              Novo Kit
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[700px] max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Criar Novo Kit</DialogTitle>
              <DialogDescription>
                Monte um pacote de serviços personalizado para seus clientes.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Nome do Kit</label>
                <Input placeholder="Ex: Kit Casamento Premium" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Descrição</label>
                <Textarea placeholder="Descreva o que está incluído no kit..." />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Preço Total</label>
                <Input placeholder="R$ 0,00" />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Itens do Kit</label>
                <div className="space-y-2">
                  {kitItems.map((item, index) => (
                    <div key={index} className="flex gap-2">
                      <Input
                        placeholder={`Item ${index + 1}`}
                        value={item}
                        onChange={(e) => updateKitItem(index, e.target.value)}
                      />
                      {kitItems.length > 1 && (
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => removeKitItem(index)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                  <Button
                    variant="outline"
                    onClick={addKitItem}
                    className="w-full"
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Adicionar Item
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Personalização Visual</label>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs text-muted-foreground">Cor Principal</label>
                    <div className="flex gap-2">
                      <div className="w-8 h-8 rounded bg-brand-gold border-2 border-white shadow-sm"></div>
                      <Input placeholder="#CBA135" className="flex-1" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs text-muted-foreground">Cor Secundária</label>
                    <div className="flex gap-2">
                      <div className="w-8 h-8 rounded bg-brand-black border-2 border-white shadow-sm"></div>
                      <Input placeholder="#1B1B1B" className="flex-1" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => setIsNewKitOpen(false)}>
                  Cancelar
                </Button>
                <Button variant="outline">
                  <Palette className="mr-2 h-4 w-4" />
                  Salvar Rascunho
                </Button>
                <Button className="bg-brand-gold hover:bg-brand-gold/90 text-brand-black">
                  Criar e Publicar Kit
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total de Kits</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+2</span> este mês
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Vendas Totais</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">47</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+8</span> este mês
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Receita de Kits</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">R$ 89.400</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+22%</span> vs mês anterior
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Taxa de Conversão</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12.5%</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+2.1%</span> vs mês anterior
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Kits Grid */}
      <div className="space-y-6">
        <div className="flex items-center space-x-2">
          <div className="relative flex-1">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar kits..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-8"
            />
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredKits.map((kit) => (
            <Card key={kit.id} className="relative overflow-hidden">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="text-lg">{kit.name}</CardTitle>
                    <Badge
                      variant={kit.status === "Ativo" ? "default" : "secondary"}
                      className={
                        kit.status === "Ativo"
                          ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
                          : ""
                      }
                    >
                      {kit.status}
                    </Badge>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Eye className="mr-2 h-4 w-4" />
                        Visualizar
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Edit className="mr-2 h-4 w-4" />
                        Editar
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Palette className="mr-2 h-4 w-4" />
                        Personalizar
                      </DropdownMenuItem>
                      {kit.shareLink && (
                        <DropdownMenuItem onClick={() => copyShareLink(kit.shareLink!)}>
                          <Copy className="mr-2 h-4 w-4" />
                          Copiar Link
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuItem className="text-red-600">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Excluir
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
                <CardDescription className="line-clamp-2">
                  {kit.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h4 className="text-sm font-medium">Itens inclusos:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    {kit.items.slice(0, 3).map((item, index) => (
                      <li key={index} className="flex items-center">
                        <div className="w-1.5 h-1.5 bg-brand-gold rounded-full mr-2"></div>
                        {item}
                      </li>
                    ))}
                    {kit.items.length > 3 && (
                      <li className="text-xs text-muted-foreground">
                        +{kit.items.length - 3} itens adicionais
                      </li>
                    )}
                  </ul>
                </div>

                <div className="flex items-center justify-between pt-4 border-t">
                  <div>
                    <div className="text-2xl font-bold text-brand-gold">{kit.price}</div>
                    <div className="text-xs text-muted-foreground">
                      {kit.sales} vendas • {kit.views} visualizações
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  {kit.shareLink ? (
                    <>
                      <Button variant="outline" size="sm" className="flex-1">
                        <ExternalLink className="mr-2 h-3 w-3" />
                        Ver Página
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => copyShareLink(kit.shareLink!)}
                      >
                        <Share className="h-3 w-3" />
                      </Button>
                    </>
                  ) : (
                    <Button variant="outline" size="sm" className="flex-1">
                      <LinkIcon className="mr-2 h-3 w-3" />
                      Gerar Link
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}