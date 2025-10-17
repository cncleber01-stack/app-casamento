'use client'

import React, { useState, useEffect } from 'react'
import { Calendar, Heart, Users, MapPin, Clock, Camera, Music, Utensils, Gift, CheckCircle, Edit3, Save, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface WeddingData {
  coupleNames: string
  weddingDate: string
  venue: string
  guestCount: string
  budget: string
  description: string
}

interface Task {
  id: number
  text: string
  completed: boolean
  category: string
}

interface Vendor {
  id: number
  name: string
  category: string
  contact: string
  price: string
  status: string
}

export default function WeddingApp() {
  const [weddingData, setWeddingData] = useState<WeddingData>({
    coupleNames: 'Ana & Carlos',
    weddingDate: '2024-06-15',
    venue: 'Jardim das Rosas',
    guestCount: '120',
    budget: '50000',
    description: 'Um casamento dos sonhos em um jardim encantado'
  })

  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, text: 'Escolher o vestido de noiva', completed: true, category: 'Vestuário' },
    { id: 2, text: 'Reservar o local da cerimônia', completed: true, category: 'Local' },
    { id: 3, text: 'Contratar fotógrafo', completed: false, category: 'Fornecedores' },
    { id: 4, text: 'Enviar convites', completed: false, category: 'Convites' },
    { id: 5, text: 'Escolher cardápio', completed: false, category: 'Catering' },
    { id: 6, text: 'Contratar banda/DJ', completed: false, category: 'Música' }
  ])

  const [vendors, setVendors] = useState<Vendor[]>([
    { id: 1, name: 'Fotografia Momentos', category: 'Fotografia', contact: '(11) 99999-9999', price: 'R$ 3.500', status: 'Contratado' },
    { id: 2, name: 'Flores & Cia', category: 'Decoração', contact: '(11) 88888-8888', price: 'R$ 2.800', status: 'Orçamento' },
    { id: 3, name: 'Sabores do Amor', category: 'Catering', contact: '(11) 77777-7777', price: 'R$ 8.500', status: 'Pendente' }
  ])

  const [editingField, setEditingField] = useState<string | null>(null)
  const [tempValue, setTempValue] = useState<string>('')
  const [newTask, setNewTask] = useState('')
  const [newVendor, setNewVendor] = useState({ name: '', category: '', contact: '', price: '', status: 'Pendente' })
  const [daysRemaining, setDaysRemaining] = useState<number>(0)

  useEffect(() => {
    const today = new Date()
    const wedding = new Date(weddingData.weddingDate)
    const diffTime = wedding.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    setDaysRemaining(diffDays)
  }, [weddingData.weddingDate])

  const handleEdit = (field: string, currentValue: string) => {
    setEditingField(field)
    setTempValue(currentValue)
  }

  const handleSave = (field: string) => {
    setWeddingData(prev => ({ ...prev, [field]: tempValue }))
    setEditingField(null)
    setTempValue('')
  }

  const handleCancel = () => {
    setEditingField(null)
    setTempValue('')
  }

  const toggleTask = (id: number) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  const addTask = () => {
    if (newTask.trim()) {
      setTasks([...tasks, {
        id: Date.now(),
        text: newTask,
        completed: false,
        category: 'Geral'
      }])
      setNewTask('')
    }
  }

  const addVendor = () => {
    if (newVendor.name.trim()) {
      setVendors([...vendors, {
        ...newVendor,
        id: Date.now()
      }])
      setNewVendor({ name: '', category: '', contact: '', price: '', status: 'Pendente' })
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('pt-BR', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  }

  const EditableField = ({ field, value, multiline = false }: { field: string, value: string, multiline?: boolean }) => {
    if (editingField === field) {
      return (
        <div className="flex items-center gap-2">
          {multiline ? (
            <Textarea
              value={tempValue}
              onChange={(e) => setTempValue(e.target.value)}
              className="flex-1 border-[#D4AF37] focus:ring-[#D4AF37]"
            />
          ) : (
            <Input
              value={tempValue}
              onChange={(e) => setTempValue(e.target.value)}
              className="flex-1 border-[#D4AF37] focus:ring-[#D4AF37]"
            />
          )}
          <Button onClick={() => handleSave(field)} size="sm" className="bg-[#D4AF37] hover:bg-[#B8941F] text-white">
            <Save className="w-4 h-4" />
          </Button>
          <Button onClick={handleCancel} size="sm" variant="outline" className="border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-white">
            <X className="w-4 h-4" />
          </Button>
        </div>
      )
    }

    return (
      <div className="flex items-center gap-2 group">
        <span className="flex-1">{value}</span>
        <Button
          onClick={() => handleEdit(field, value)}
          size="sm"
          variant="ghost"
          className="opacity-0 group-hover:opacity-100 transition-opacity text-[#D4AF37] hover:bg-[#D4AF37] hover:text-white"
        >
          <Edit3 className="w-4 h-4" />
        </Button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF8E7] via-[#F5F5DC] to-[#FAF0E6] p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header com Logo */}
        <div className="text-center mb-8">
          <div className="flex justify-center items-center mb-4">
            <img 
              src="https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/c6bce5e6-68cf-4166-bea2-fa0b202bb1ad.png" 
              alt="Logo do Casamento" 
              className="h-16 w-auto"
            />
          </div>
          <h1 className="text-4xl font-bold text-[#8B4513] mb-2">Planejador de Casamento</h1>
          <p className="text-[#A0522D] text-lg">Organize o seu dia especial</p>
        </div>

        {/* Informações Principais */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-[#D4AF37]/20">
          <div className="text-center mb-6">
            <Heart className="w-12 h-12 text-[#D4AF37] mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-[#8B4513] mb-2">
              <EditableField field="coupleNames" value={weddingData.coupleNames} />
            </h2>
            <div className="text-[#A0522D] mb-4">
              <EditableField field="description" value={weddingData.description} multiline />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-[#D4AF37]" />
                <div className="flex-1">
                  <p className="font-semibold text-[#8B4513]">Data do Casamento</p>
                  <EditableField field="weddingDate" value={weddingData.weddingDate} />
                  <p className="text-sm text-[#A0522D] mt-2">
                    {formatDate(weddingData.weddingDate)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-[#D4AF37]" />
                <div className="flex-1">
                  <p className="font-semibold text-[#8B4513]">Local</p>
                  <EditableField field="venue" value={weddingData.venue} />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Users className="w-5 h-5 text-[#D4AF37]" />
                <div className="flex-1">
                  <p className="font-semibold text-[#8B4513]">Número de Convidados</p>
                  <EditableField field="guestCount" value={weddingData.guestCount} />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Gift className="w-5 h-5 text-[#D4AF37]" />
                <div className="flex-1">
                  <p className="font-semibold text-[#8B4513]">Orçamento</p>
                  <EditableField field="budget" value={`R$ ${weddingData.budget}`} />
                </div>
              </div>
            </div>
          </div>

          {/* Contador de Dias */}
          <div className="bg-gradient-to-r from-[#D4AF37] to-[#B8941F] rounded-xl p-6 mt-6 text-center">
            <Clock className="w-8 h-8 text-white mx-auto mb-2" />
            <h3 className="text-2xl font-bold text-white mb-1">
              {daysRemaining > 0 ? `${daysRemaining} dias restantes` : 'Hoje é o grande dia!'}
            </h3>
            <p className="text-white/90">até o seu casamento dos sonhos</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Lista de Tarefas */}
          <Card className="border-[#D4AF37]/20 shadow-xl">
            <CardHeader className="bg-gradient-to-r from-[#D4AF37] to-[#B8941F] text-white rounded-t-lg">
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-6 h-6" />
                Lista de Tarefas
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-3 mb-4">
                {tasks.map(task => (
                  <div key={task.id} className="flex items-center gap-3 p-3 rounded-lg bg-[#FFF8E7] border border-[#D4AF37]/20">
                    <button
                      onClick={() => toggleTask(task.id)}
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        task.completed 
                          ? 'bg-[#D4AF37] border-[#D4AF37] text-white' 
                          : 'border-[#D4AF37] hover:bg-[#D4AF37]/10'
                      }`}
                    >
                      {task.completed && <CheckCircle className="w-3 h-3" />}
                    </button>
                    <div className="flex-1">
                      <p className={`${task.completed ? 'line-through text-[#A0522D]' : 'text-[#8B4513]'}`}>
                        {task.text}
                      </p>
                      <p className="text-xs text-[#A0522D]">{task.category}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-2">
                <Input
                  placeholder="Nova tarefa..."
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                  className="border-[#D4AF37] focus:ring-[#D4AF37]"
                  onKeyPress={(e) => e.key === 'Enter' && addTask()}
                />
                <Button onClick={addTask} className="bg-[#D4AF37] hover:bg-[#B8941F] text-white">
                  Adicionar
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Fornecedores */}
          <Card className="border-[#D4AF37]/20 shadow-xl">
            <CardHeader className="bg-gradient-to-r from-[#D4AF37] to-[#B8941F] text-white rounded-t-lg">
              <CardTitle className="flex items-center gap-2">
                <Users className="w-6 h-6" />
                Fornecedores
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4 mb-4">
                {vendors.map(vendor => (
                  <div key={vendor.id} className="p-4 rounded-lg bg-[#FFF8E7] border border-[#D4AF37]/20">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold text-[#8B4513]">{vendor.name}</h4>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        vendor.status === 'Contratado' 
                          ? 'bg-green-100 text-green-800' 
                          : vendor.status === 'Orçamento'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {vendor.status}
                      </span>
                    </div>
                    <p className="text-sm text-[#A0522D] mb-1">{vendor.category}</p>
                    <p className="text-sm text-[#A0522D] mb-1">{vendor.contact}</p>
                    <p className="font-semibold text-[#D4AF37]">{vendor.price}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <Input
                  placeholder="Nome do fornecedor"
                  value={newVendor.name}
                  onChange={(e) => setNewVendor({...newVendor, name: e.target.value})}
                  className="border-[#D4AF37] focus:ring-[#D4AF37]"
                />
                <div className="grid grid-cols-2 gap-2">
                  <Input
                    placeholder="Categoria"
                    value={newVendor.category}
                    onChange={(e) => setNewVendor({...newVendor, category: e.target.value})}
                    className="border-[#D4AF37] focus:ring-[#D4AF37]"
                  />
                  <Input
                    placeholder="Preço"
                    value={newVendor.price}
                    onChange={(e) => setNewVendor({...newVendor, price: e.target.value})}
                    className="border-[#D4AF37] focus:ring-[#D4AF37]"
                  />
                </div>
                <Input
                  placeholder="Contato"
                  value={newVendor.contact}
                  onChange={(e) => setNewVendor({...newVendor, contact: e.target.value})}
                  className="border-[#D4AF37] focus:ring-[#D4AF37]"
                />
                <Button onClick={addVendor} className="w-full bg-[#D4AF37] hover:bg-[#B8941F] text-white">
                  Adicionar Fornecedor
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Seções Adicionais */}
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <Card className="border-[#D4AF37]/20 shadow-xl">
            <CardHeader className="bg-gradient-to-r from-[#D4AF37] to-[#B8941F] text-white rounded-t-lg">
              <CardTitle className="flex items-center gap-2">
                <Camera className="w-5 h-5" />
                Fotografia
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <p className="text-[#8B4513] text-sm">Capture os momentos especiais do seu grande dia</p>
            </CardContent>
          </Card>

          <Card className="border-[#D4AF37]/20 shadow-xl">
            <CardHeader className="bg-gradient-to-r from-[#D4AF37] to-[#B8941F] text-white rounded-t-lg">
              <CardTitle className="flex items-center gap-2">
                <Music className="w-5 h-5" />
                Música
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <p className="text-[#8B4513] text-sm">Trilha sonora perfeita para celebrar o amor</p>
            </CardContent>
          </Card>

          <Card className="border-[#D4AF37]/20 shadow-xl">
            <CardHeader className="bg-gradient-to-r from-[#D4AF37] to-[#B8941F] text-white rounded-t-lg">
              <CardTitle className="flex items-center gap-2">
                <Utensils className="w-5 h-5" />
                Catering
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <p className="text-[#8B4513] text-sm">Sabores inesquecíveis para seus convidados</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}