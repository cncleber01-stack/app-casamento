"use client"

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Checkbox } from '@/components/ui/checkbox'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Calendar, Heart, DollarSign, Users, CheckSquare, Clock, MapPin, Phone, Mail, Plus, Trash2, Edit, Save, X, Download, LogOut, Lock } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { Auth } from '@supabase/auth-ui-react'
import { ThemeSupa } from '@supabase/auth-ui-shared'
import type { User } from '@supabase/supabase-js'

interface Expense {
  id: string
  category: string
  description: string
  budgeted: number
  spent: number
  status: 'pending' | 'paid' | 'overdue'
}

interface Guest {
  id: string
  name: string
  email: string
  phone: string
  confirmed: boolean
  status: 'pendente' | 'confirmado'
  plusOne: boolean
}

interface Task {
  id: string
  title: string
  description: string
  dueDate: string
  completed: boolean
  priority: 'low' | 'medium' | 'high'
}

interface Vendor {
  id: string
  name: string
  category: string
  contact: string
  phone: string
  email: string
  price: number
  status: 'contacted' | 'booked' | 'paid'
}

// Componente de Login
function LoginScreen() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-cyan-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <Card className="bg-white/80 backdrop-blur-sm shadow-2xl border-pink-200/50">
          <CardHeader className="text-center pb-8">
            <div className="flex justify-center items-center mb-6">
              <img 
                src="https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/91e395a9-1cf5-4d83-9a54-372a411bdd95.png" 
                alt="Logo do Casamento" 
                className="h-16 w-auto"
              />
            </div>
            <div className="flex items-center justify-center gap-2 mb-4">
              <Heart className="w-6 h-6 text-pink-400" />
              <CardTitle className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                Planejador de Casamento
              </CardTitle>
              <Heart className="w-6 h-6 text-pink-400" />
            </div>
            <CardDescription className="text-purple-600">
              Faça login para acessar seu planejamento
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-6 p-4 bg-gradient-to-r from-pink-50 to-purple-50 rounded-lg border border-pink-200 text-center">
              <Lock className="w-8 h-8 text-purple-500 mx-auto mb-2" />
              <p className="text-sm text-purple-600">
                Acesso seguro ao seu planejamento de casamento
              </p>
            </div>
            <Auth
              supabaseClient={supabase}
              appearance={{
                theme: ThemeSupa,
                variables: {
                  default: {
                    colors: {
                      brand: '#EC4899',
                      brandAccent: '#DB2777',
                      brandButtonText: 'white',
                      defaultButtonBackground: '#FDF2F8',
                      defaultButtonBackgroundHover: '#FCE7F3',
                      inputBackground: 'white',
                      inputBorder: '#F9A8D4',
                      inputBorderHover: '#EC4899',
                      inputBorderFocus: '#DB2777',
                    },
                  },
                },
                className: {
                  container: 'space-y-4',
                  button: 'rounded-lg font-medium transition-all duration-200',
                  input: 'rounded-lg border-pink-300 focus:border-pink-500 focus:ring-pink-500',
                },
              }}
              localization={{
                variables: {
                  sign_in: {
                    email_label: 'Email',
                    password_label: 'Senha',
                    button_label: 'Entrar',
                    loading_button_label: 'Entrando...',
                    link_text: 'Já tem uma conta? Entre aqui',
                  },
                  sign_up: {
                    email_label: 'Email',
                    password_label: 'Senha',
                    button_label: 'Criar conta',
                    loading_button_label: 'Criando conta...',
                    link_text: 'Não tem uma conta? Crie aqui',
                  },
                  forgotten_password: {
                    email_label: 'Email',
                    button_label: 'Enviar instruções',
                    loading_button_label: 'Enviando...',
                    link_text: 'Esqueceu sua senha?',
                  },
                },
              }}
              providers={[]}
              redirectTo={window.location.origin}
            />
          </CardContent>
        </Card>
        
        <div className="text-center mt-8">
          <div className="flex items-center justify-center gap-2 text-purple-400">
            <Heart className="w-4 h-4" />
            <span className="text-sm">Seu casamento dos sonhos começa aqui</span>
            <Heart className="w-4 h-4" />
          </div>
        </div>
      </div>
    </div>
  )
}

// Componente Principal do App
function WeddingPlannerApp({ user }: { user: User }) {
  const [weddingDate, setWeddingDate] = useState('2024-06-15')
  const [totalBudget, setTotalBudget] = useState(50000)
  const [coupleNames, setCoupleNames] = useState('Ana & Carlos')
  const [venue, setVenue] = useState('Jardim das Rosas')
  const [eventDescription, setEventDescription] = useState('')
  const [isSaving, setIsSaving] = useState(false)
  const [saveMessage, setSaveMessage] = useState('')
  
  // Estados para edição
  const [editingField, setEditingField] = useState<string | null>(null)
  const [tempValue, setTempValue] = useState<string>('')
  
  const [expenses, setExpenses] = useState<Expense[]>([
    { id: '1', category: 'Local', description: 'Salão de festas', budgeted: 15000, spent: 15000, status: 'paid' },
    { id: '2', category: 'Buffet', description: 'Buffet completo', budgeted: 12000, spent: 0, status: 'pending' },
    { id: '3', category: 'Fotografia', description: 'Fotógrafo + videomaker', budgeted: 8000, spent: 4000, status: 'pending' },
    { id: '4', category: 'Flores', description: 'Decoração floral', budgeted: 3000, spent: 0, status: 'pending' },
    { id: '5', category: 'Música', description: 'DJ + som', budgeted: 2500, spent: 0, status: 'pending' },
  ])

  const [guests, setGuests] = useState<Guest[]>([
    { id: '1', name: 'Maria Silva', email: 'maria@email.com', phone: '(11) 99999-9999', confirmed: true, status: 'confirmado', plusOne: true },
    { id: '2', name: 'João Santos', email: 'joao@email.com', phone: '(11) 88888-8888', confirmed: false, status: 'pendente', plusOne: false },
    { id: '3', name: 'Ana Costa', email: 'ana@email.com', phone: '(11) 77777-7777', confirmed: true, status: 'confirmado', plusOne: true },
  ])

  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', title: 'Escolher vestido de noiva', description: 'Visitar 3 lojas diferentes', dueDate: '2024-03-15', completed: true, priority: 'high' },
    { id: '2', title: 'Enviar convites', description: 'Enviar convites digitais', dueDate: '2024-04-01', completed: false, priority: 'high' },
    { id: '3', title: 'Prova do cardápio', description: 'Degustação no buffet', dueDate: '2024-04-15', completed: false, priority: 'medium' },
    { id: '4', title: 'Escolher alianças', description: 'Visitar joalheria', dueDate: '2024-05-01', completed: false, priority: 'medium' },
  ])

  const [vendors, setVendors] = useState<Vendor[]>([
    { id: '1', name: 'Buffet Elegance', category: 'Buffet', contact: 'Carlos', phone: '(11) 3333-3333', email: 'carlos@elegance.com', price: 12000, status: 'booked' },
    { id: '2', name: 'Foto & Vídeo Premium', category: 'Fotografia', contact: 'Ana', phone: '(11) 4444-4444', email: 'ana@premium.com', price: 8000, status: 'contacted' },
    { id: '3', name: 'Flores & Cia', category: 'Flores', contact: 'Pedro', phone: '(11) 5555-5555', email: 'pedro@flores.com', price: 3000, status: 'contacted' },
  ])

  const totalSpent = expenses.reduce((sum, expense) => sum + expense.spent, 0)
  const budgetUsed = (totalSpent / totalBudget) * 100
  const confirmedGuests = guests.filter(guest => guest.confirmed).length
  const totalGuests = guests.reduce((sum, guest) => sum + (guest.plusOne ? 2 : 1), 0)
  const completedTasks = tasks.filter(task => task.completed).length
  const taskProgress = (completedTasks / tasks.length) * 100

  const daysUntilWedding = Math.ceil((new Date(weddingDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))

  // Carregar dados do usuário ao inicializar
  useEffect(() => {
    loadUserData()
  }, [user])

  // Função para carregar dados do usuário
  const loadUserData = async () => {
    if (!user) return

    try {
      const { data, error } = await supabase
        .from('wedding_data')
        .select('*')
        .eq('user_id', user.id)
        .single()

      if (error && error.code !== 'PGRST116') {
        console.error('Erro ao carregar dados:', error)
        return
      }

      if (data) {
        // Carregar informações do casamento
        if (data.wedding_info) {
          setCoupleNames(data.wedding_info.coupleNames || 'Ana & Carlos')
          setWeddingDate(data.wedding_info.weddingDate || '2024-06-15')
          setVenue(data.wedding_info.venue || 'Jardim das Rosas')
          setTotalBudget(data.wedding_info.totalBudget || 50000)
          setEventDescription(data.wedding_info.eventDescription || '')
        }

        // Carregar listas
        if (data.vendors) setVendors(data.vendors)
        if (data.guests) setGuests(data.guests)
        if (data.tasks) setTasks(data.tasks)
        if (data.expenses) setExpenses(data.expenses)
      }
    } catch (error) {
      console.error('Erro ao carregar dados:', error)
    }
  }

  // Função para salvar dados no Supabase - CORRIGIDA
  const saveToSupabase = async () => {
    if (!user) {
      setSaveMessage('❌ Erro: Usuário não autenticado')
      return
    }

    setIsSaving(true)
    setSaveMessage('')
    
    try {
      // Verificar se a tabela existe e criar se necessário
      const { error: tableError } = await supabase
        .from('wedding_data')
        .select('id')
        .limit(1)

      if (tableError && tableError.code === '42P01') {
        // Tabela não existe, criar automaticamente
        const createTableSQL = `
          CREATE TABLE IF NOT EXISTS wedding_data (
            id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
            user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
            wedding_info JSONB,
            vendors JSONB,
            guests JSONB,
            tasks JSONB,
            expenses JSONB,
            summary JSONB,
            created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
            updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
            UNIQUE(user_id)
          );

          -- Habilitar RLS
          ALTER TABLE wedding_data ENABLE ROW LEVEL SECURITY;

          -- Política para usuários autenticados
          CREATE POLICY "Users can manage their own wedding data" ON wedding_data
            FOR ALL USING (auth.uid() = user_id);
        `
        
        const { error: createError } = await supabase.rpc('exec_sql', { sql: createTableSQL })
        if (createError) {
          console.error('Erro ao criar tabela:', createError)
        }
      }

      const weddingData = {
        user_id: user.id,
        wedding_info: {
          coupleNames,
          weddingDate,
          venue,
          totalBudget,
          eventDescription
        },
        vendors,
        guests,
        tasks,
        expenses,
        summary: {
          totalSpent,
          budgetUsed,
          confirmedGuests,
          totalGuests,
          completedTasks,
          taskProgress,
          daysUntilWedding
        },
        updated_at: new Date().toISOString()
      }

      const { error } = await supabase
        .from('wedding_data')
        .upsert(weddingData, { 
          onConflict: 'user_id',
          ignoreDuplicates: false 
        })

      if (error) {
        console.error('Erro detalhado ao salvar:', error)
        setSaveMessage(`❌ Erro ao salvar: ${error.message}`)
        return
      }

      setSaveMessage('✅ Dados salvos com sucesso!')
      setTimeout(() => setSaveMessage(''), 3000)
    } catch (error) {
      console.error('Erro ao salvar:', error)
      setSaveMessage('❌ Erro inesperado ao salvar os dados')
      setTimeout(() => setSaveMessage(''), 3000)
    } finally {
      setIsSaving(false)
    }
  }

  // Função de logout
  const handleLogout = async () => {
    await supabase.auth.signOut()
  }

  // Funções de edição
  const handleEdit = (field: string, currentValue: string) => {
    setEditingField(field)
    setTempValue(currentValue)
  }

  const handleSave = (field: string) => {
    switch (field) {
      case 'coupleNames':
        setCoupleNames(tempValue)
        break
      case 'venue':
        setVenue(tempValue)
        break
      case 'weddingDate':
        setWeddingDate(tempValue)
        break
      case 'totalBudget':
        setTotalBudget(Number(tempValue.replace(/[^\d]/g, '')))
        break
      case 'eventDescription':
        setEventDescription(tempValue)
        break
    }
    setEditingField(null)
    setTempValue('')
  }

  const handleCancel = () => {
    setEditingField(null)
    setTempValue('')
  }

  const EditableField = ({ field, value, type = 'text', multiline = false }: { field: string, value: string, type?: string, multiline?: boolean }) => {
    if (editingField === field) {
      return (
        <div className="flex items-center gap-2">
          {multiline ? (
            <Textarea
              value={tempValue}
              onChange={(e) => setTempValue(e.target.value)}
              className="flex-1 border-pink-300 focus:ring-pink-500 focus:border-pink-500 min-h-[100px]"
              placeholder="Digite uma descrição detalhada do evento..."
              maxLength={10000}
            />
          ) : (
            <Input
              type={type}
              value={tempValue}
              onChange={(e) => setTempValue(e.target.value)}
              className="flex-1 border-pink-300 focus:ring-pink-500 focus:border-pink-500"
              maxLength={field === 'coupleNames' ? 200 : field === 'venue' ? 300 : 50}
            />
          )}
          <Button onClick={() => handleSave(field)} size="sm" className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white">
            <Save className="w-4 h-4" />
          </Button>
          <Button onClick={handleCancel} size="sm" variant="outline" className="border-pink-300 text-pink-600 hover:bg-pink-50">
            <X className="w-4 h-4" />
          </Button>
        </div>
      )
    }

    return (
      <div className="flex items-center gap-2 group">
        <span className="flex-1">{value || (multiline ? 'Clique para adicionar uma descrição detalhada...' : 'Clique para editar...')}</span>
        <Button
          onClick={() => handleEdit(field, value)}
          size="sm"
          variant="ghost"
          className="opacity-0 group-hover:opacity-100 transition-opacity text-pink-600 hover:bg-pink-50"
        >
          <Edit className="w-4 h-4" />
        </Button>
      </div>
    )
  }

  // Funções para Fornecedores
  const addVendor = () => {
    const newVendor: Vendor = {
      id: Date.now().toString(),
      name: 'Novo Fornecedor',
      category: 'Categoria',
      contact: 'Nome do Contato',
      phone: '(00) 00000-0000',
      email: 'email@exemplo.com',
      price: 0,
      status: 'contacted'
    }
    setVendors([...vendors, newVendor])
  }

  const updateVendor = (id: string, field: keyof Vendor, value: any) => {
    setVendors(vendors.map(vendor => 
      vendor.id === id ? { ...vendor, [field]: value } : vendor
    ))
  }

  const deleteVendor = (id: string) => {
    setVendors(vendors.filter(vendor => vendor.id !== id))
  }

  // Funções para Convidados
  const addGuest = () => {
    const newGuest: Guest = {
      id: Date.now().toString(),
      name: 'Novo Convidado',
      email: 'email@exemplo.com',
      phone: '(00) 00000-0000',
      confirmed: false,
      status: 'pendente',
      plusOne: false
    }
    setGuests([...guests, newGuest])
  }

  const updateGuest = (id: string, field: keyof Guest, value: any) => {
    setGuests(guests.map(guest => 
      guest.id === id ? { ...guest, [field]: value } : guest
    ))
  }

  const deleteGuest = (id: string) => {
    setGuests(guests.filter(guest => guest.id !== id))
  }

  const toggleGuestConfirmation = (guestId: string) => {
    setGuests(guests.map(guest => 
      guest.id === guestId ? { 
        ...guest, 
        confirmed: !guest.confirmed,
        status: !guest.confirmed ? 'confirmado' : 'pendente'
      } : guest
    ))
  }

  // Funções para Tarefas
  const addTask = () => {
    const newTask: Task = {
      id: Date.now().toString(),
      title: 'Nova Tarefa',
      description: 'Descrição da tarefa',
      dueDate: new Date().toISOString().split('T')[0],
      completed: false,
      priority: 'medium'
    }
    setTasks([...tasks, newTask])
  }

  const updateTask = (id: string, field: keyof Task, value: any) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, [field]: value } : task
    ))
  }

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const toggleTaskComplete = (taskId: string) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ))
  }

  // Função para salvar dados (download local - mantida como backup)
  const saveData = () => {
    const data = {
      weddingInfo: {
        coupleNames,
        weddingDate,
        venue,
        totalBudget,
        eventDescription
      },
      vendors,
      guests,
      tasks,
      expenses,
      summary: {
        totalSpent,
        budgetUsed,
        confirmedGuests,
        totalGuests,
        completedTasks,
        taskProgress,
        daysUntilWedding
      }
    }
    
    const dataStr = JSON.stringify(data, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `planejamento-casamento-${coupleNames.replace(/[^a-zA-Z0-9]/g, '-')}.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-400'
      case 'medium': return 'bg-yellow-400'
      case 'low': return 'bg-green-400'
      default: return 'bg-gray-400'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-green-400'
      case 'pending': return 'bg-yellow-400'
      case 'overdue': return 'bg-red-400'
      default: return 'bg-gray-400'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-cyan-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header com Logo e Logout */}
        <div className="text-center mb-8">
          <div className="flex justify-between items-center mb-6">
            <div className="flex-1"></div>
            <div className="flex justify-center items-center">
              <img 
                src="https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/91e395a9-1cf5-4d83-9a54-372a411bdd95.png" 
                alt="Logo do Casamento" 
                className="h-20 w-auto"
              />
            </div>
            <div className="flex-1 flex justify-end">
              <Button 
                onClick={handleLogout}
                variant="outline"
                size="sm"
                className="border-pink-300 text-pink-600 hover:bg-pink-50"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Sair
              </Button>
            </div>
          </div>
          <div className="flex items-center justify-center gap-2 mb-4">
            <Heart className="w-8 h-8 text-pink-400" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
              Planejador de Casamento
            </h1>
            <Heart className="w-8 h-8 text-pink-400" />
          </div>
          <p className="text-lg text-purple-600 mb-6">
            Organize seu dia especial sem estresse - tudo em um só lugar
          </p>
          
          {/* Informações Editáveis do Casal */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 mb-8 border border-pink-200/50">
            <div className="text-center mb-6">
              {/* Campo de Descrição do Evento */}
              <div className="mb-6 p-4 bg-gradient-to-r from-pink-50 to-purple-50 rounded-lg border border-pink-200">
                <Label className="text-sm font-medium text-purple-700 mb-2 block">Descrição do Evento</Label>
                <EditableField field="eventDescription" value={eventDescription} multiline={true} />
              </div>
              
              <h2 className="text-3xl font-bold text-purple-800 mb-4">
                <EditableField field="coupleNames" value={coupleNames} />
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-pink-500" />
                    <div className="flex-1">
                      <p className="font-semibold text-purple-700">Data do Casamento</p>
                      <EditableField field="weddingDate" value={weddingDate} type="date" />
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-pink-500" />
                    <div className="flex-1">
                      <p className="font-semibold text-purple-700">Local</p>
                      <EditableField field="venue" value={venue} />
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <DollarSign className="w-5 h-5 text-pink-500" />
                    <div className="flex-1">
                      <p className="font-semibold text-purple-700">Orçamento Total</p>
                      <EditableField field="totalBudget" value={`R$ ${totalBudget.toLocaleString()}`} />
                    </div>
                  </div>
                  <div className="flex justify-center gap-3">
                    <Button 
                      onClick={saveToSupabase} 
                      disabled={isSaving}
                      className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      <Save className="w-4 h-4 mr-2" />
                      {isSaving ? 'Salvando...' : 'Salvar no Supabase'}
                    </Button>
                    <Button 
                      onClick={saveData} 
                      variant="outline"
                      className="border-pink-300 text-pink-600 hover:bg-pink-50"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Backup Local
                    </Button>
                  </div>
                  {/* Mensagem de status do salvamento */}
                  {saveMessage && (
                    <div className="text-center mt-2">
                      <p className={`text-sm font-medium ${saveMessage.includes('✅') ? 'text-green-600' : 'text-red-600'}`}>
                        {saveMessage}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
          
          {/* Countdown */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 mb-8 max-w-md mx-auto border border-pink-200/50">
            <div className="text-center">
              <Calendar className="w-8 h-8 text-pink-500 mx-auto mb-2" />
              <h3 className="text-xl font-semibold text-purple-700 mb-2">Contagem Regressiva</h3>
              <div className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent mb-2">
                {daysUntilWedding} dias
              </div>
              <p className="text-purple-600">até o grande dia!</p>
              <p className="text-sm text-purple-400 mt-2">
                {new Date(weddingDate).toLocaleDateString('pt-BR', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
            </div>
          </div>
        </div>

        {/* Dashboard Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white/80 backdrop-blur-sm shadow-lg border-pink-200/50 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-purple-600">Orçamento</CardTitle>
              <DollarSign className="h-4 w-4 text-pink-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-800">
                R$ {totalSpent.toLocaleString()}
              </div>
              <p className="text-xs text-purple-600 mb-2">
                de R$ {totalBudget.toLocaleString()}
              </p>
              <Progress value={budgetUsed} className="h-2" />
              <p className="text-xs text-purple-400 mt-1">
                {budgetUsed.toFixed(1)}% utilizado
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm shadow-lg border-pink-200/50 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-purple-600">Convidados</CardTitle>
              <Users className="h-4 w-4 text-pink-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-800">
                {confirmedGuests}
              </div>
              <p className="text-xs text-purple-600">
                confirmados de {totalGuests} convidados
              </p>
              <Progress value={(confirmedGuests / totalGuests) * 100} className="h-2 mt-2" />
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm shadow-lg border-pink-200/50 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-purple-600">Tarefas</CardTitle>
              <CheckSquare className="h-4 w-4 text-pink-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-800">
                {completedTasks}/{tasks.length}
              </div>
              <p className="text-xs text-purple-600">
                tarefas concluídas
              </p>
              <Progress value={taskProgress} className="h-2 mt-2" />
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm shadow-lg border-pink-200/50 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-purple-600">Fornecedores</CardTitle>
              <MapPin className="h-4 w-4 text-pink-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-800">
                {vendors.filter(v => v.status === 'booked').length}
              </div>
              <p className="text-xs text-purple-600">
                de {vendors.length} contratados
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="budget" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 bg-white/80 backdrop-blur-sm shadow-lg rounded-xl p-1 border border-pink-200/50">
            <TabsTrigger value="budget" className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500 data-[state=active]:to-purple-600 data-[state=active]:text-white">
              <DollarSign className="w-4 h-4" />
              Orçamento
            </TabsTrigger>
            <TabsTrigger value="vendors" className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500 data-[state=active]:to-purple-600 data-[state=active]:text-white">
              <MapPin className="w-4 h-4" />
              Fornecedores
            </TabsTrigger>
            <TabsTrigger value="guests" className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500 data-[state=active]:to-purple-600 data-[state=active]:text-white">
              <Users className="w-4 h-4" />
              Convidados
            </TabsTrigger>
            <TabsTrigger value="tasks" className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500 data-[state=active]:to-purple-600 data-[state=active]:text-white">
              <CheckSquare className="w-4 h-4" />
              Tarefas
            </TabsTrigger>
          </TabsList>

          {/* Budget Tab - Dashboard dos Fornecedores */}
          <TabsContent value="budget" className="space-y-6">
            <Card className="bg-white/80 backdrop-blur-sm shadow-lg border-pink-200/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-purple-800">
                  <DollarSign className="w-5 h-5 text-pink-500" />
                  Dashboard Orçamentário
                </CardTitle>
                <CardDescription className="text-purple-600">
                  Resumo completo baseado nos dados dos fornecedores
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
                  {vendors.map((vendor) => (
                    <div key={vendor.id} className="p-4 bg-gradient-to-r from-pink-50 to-purple-50 rounded-lg border border-pink-200">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-purple-800">{vendor.category}</h4>
                        <Badge className={
                          vendor.status === 'booked' ? 'bg-green-400 text-white' : 
                          vendor.status === 'paid' ? 'bg-blue-400 text-white' : 'bg-yellow-400 text-white'
                        }>
                          {vendor.status === 'booked' ? 'Contratado' : 
                           vendor.status === 'paid' ? 'Pago' : 'Contatado'}
                        </Badge>
                      </div>
                      <p className="text-sm text-purple-600 mb-2">{vendor.name}</p>
                      <div className="text-lg font-bold text-purple-800">
                        R$ {vendor.price.toLocaleString()}
                      </div>
                      <div className="text-xs text-purple-400 mt-1">
                        Contato: {vendor.contact}
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="p-4 bg-gradient-to-r from-pink-100 to-purple-100 rounded-lg border border-pink-200">
                    <h4 className="font-semibold text-purple-800 mb-2">Total Fornecedores</h4>
                    <div className="text-2xl font-bold text-purple-700">
                      R$ {vendors.reduce((sum, v) => sum + v.price, 0).toLocaleString()}
                    </div>
                    <p className="text-sm text-purple-600">Valor total dos fornecedores</p>
                  </div>
                  
                  <div className="p-4 bg-gradient-to-r from-pink-100 to-purple-100 rounded-lg border border-pink-200">
                    <h4 className="font-semibold text-purple-800 mb-2">Orçamento Restante</h4>
                    <div className="text-2xl font-bold text-purple-700">
                      R$ {(totalBudget - vendors.reduce((sum, v) => sum + v.price, 0)).toLocaleString()}
                    </div>
                    <p className="text-sm text-purple-600">Disponível para outros gastos</p>
                  </div>
                  
                  <div className="p-4 bg-gradient-to-r from-pink-100 to-purple-100 rounded-lg border border-pink-200">
                    <h4 className="font-semibold text-purple-800 mb-2">Status Geral</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-purple-600">Contratados:</span>
                        <span className="font-medium text-green-600">{vendors.filter(v => v.status === 'booked').length}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-purple-600">Contatados:</span>
                        <span className="font-medium text-yellow-600">{vendors.filter(v => v.status === 'contacted').length}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Vendors Tab - Totalmente Editável */}
          <TabsContent value="vendors" className="space-y-6">
            <Card className="bg-white/80 backdrop-blur-sm shadow-lg border-pink-200/50">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2 text-purple-800">
                      <MapPin className="w-5 h-5 text-pink-500" />
                      Fornecedores
                    </CardTitle>
                    <CardDescription className="text-purple-600">
                      Gerencie todos os fornecedores do seu casamento
                    </CardDescription>
                  </div>
                  <Button onClick={addVendor} className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white">
                    <Plus className="w-4 h-4 mr-2" />
                    Adicionar Fornecedor
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {vendors.map((vendor) => (
                    <div key={vendor.id} className="p-4 bg-gradient-to-r from-pink-50 to-purple-50 rounded-lg border border-pink-200">
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div>
                          <Label className="text-sm font-medium text-purple-700">Nome do Fornecedor</Label>
                          <Input
                            value={vendor.name}
                            onChange={(e) => updateVendor(vendor.id, 'name', e.target.value)}
                            className="mt-1 border-pink-300 focus:ring-pink-500 focus:border-pink-500"
                            maxLength={200}
                          />
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-purple-700">Categoria</Label>
                          <Input
                            value={vendor.category}
                            onChange={(e) => updateVendor(vendor.id, 'category', e.target.value)}
                            className="mt-1 border-pink-300 focus:ring-pink-500 focus:border-pink-500"
                            maxLength={100}
                          />
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-purple-700">Valor Cobrado</Label>
                          <Input
                            type="number"
                            value={vendor.price}
                            onChange={(e) => updateVendor(vendor.id, 'price', Number(e.target.value))}
                            className="mt-1 border-pink-300 focus:ring-pink-500 focus:border-pink-500"
                            max={999999999}
                          />
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-purple-700">Nome do Contato</Label>
                          <Input
                            value={vendor.contact}
                            onChange={(e) => updateVendor(vendor.id, 'contact', e.target.value)}
                            className="mt-1 border-pink-300 focus:ring-pink-500 focus:border-pink-500"
                            maxLength={150}
                          />
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-purple-700">Telefone</Label>
                          <Input
                            value={vendor.phone}
                            onChange={(e) => updateVendor(vendor.id, 'phone', e.target.value)}
                            className="mt-1 border-pink-300 focus:ring-pink-500 focus:border-pink-500"
                            maxLength={20}
                          />
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-purple-700">Email</Label>
                          <Input
                            type="email"
                            value={vendor.email}
                            onChange={(e) => updateVendor(vendor.id, 'email', e.target.value)}
                            className="mt-1 border-pink-300 focus:ring-pink-500 focus:border-pink-500"
                            maxLength={200}
                          />
                        </div>
                      </div>
                      <div className="flex items-center justify-between mt-4 pt-4 border-t border-pink-200">
                        <Select value={vendor.status} onValueChange={(value) => updateVendor(vendor.id, 'status', value)}>
                          <SelectTrigger className="w-40 border-pink-300 focus:ring-pink-500 focus:border-pink-500">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="contacted">Contatado</SelectItem>
                            <SelectItem value="booked">Contratado</SelectItem>
                            <SelectItem value="paid">Pago</SelectItem>
                          </SelectContent>
                        </Select>
                        <Button 
                          onClick={() => deleteVendor(vendor.id)} 
                          variant="outline" 
                          size="sm" 
                          className="text-red-500 hover:text-red-600 border-red-300 hover:border-red-400 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Excluir
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Guests Tab - Múltiplos Convidados */}
          <TabsContent value="guests" className="space-y-6">
            <Card className="bg-white/80 backdrop-blur-sm shadow-lg border-pink-200/50">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2 text-purple-800">
                      <Users className="w-5 h-5 text-pink-500" />
                      Lista de Convidados
                    </CardTitle>
                    <CardDescription className="text-purple-600">
                      Gerencie todos os convidados e suas confirmações
                    </CardDescription>
                  </div>
                  <Button onClick={addGuest} className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white">
                    <Plus className="w-4 h-4 mr-2" />
                    Adicionar Convidado
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {guests.map((guest) => (
                    <div key={guest.id} className="p-4 bg-gradient-to-r from-pink-50 to-purple-50 rounded-lg border border-pink-200">
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div>
                          <Label className="text-sm font-medium text-purple-700">Nome do Convidado</Label>
                          <Input
                            value={guest.name}
                            onChange={(e) => updateGuest(guest.id, 'name', e.target.value)}
                            className="mt-1 border-pink-300 focus:ring-pink-500 focus:border-pink-500"
                            maxLength={200}
                          />
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-purple-700">Email</Label>
                          <Input
                            type="email"
                            value={guest.email}
                            onChange={(e) => updateGuest(guest.id, 'email', e.target.value)}
                            className="mt-1 border-pink-300 focus:ring-pink-500 focus:border-pink-500"
                            maxLength={200}
                          />
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-purple-700">Telefone</Label>
                          <Input
                            value={guest.phone}
                            onChange={(e) => updateGuest(guest.id, 'phone', e.target.value)}
                            className="mt-1 border-pink-300 focus:ring-pink-500 focus:border-pink-500"
                            maxLength={20}
                          />
                        </div>
                      </div>
                      <div className="flex items-center justify-between mt-4 pt-4 border-t border-pink-200">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2">
                            <Checkbox 
                              checked={guest.confirmed}
                              onCheckedChange={() => toggleGuestConfirmation(guest.id)}
                            />
                            <span className="text-sm text-purple-600">Confirmado</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Checkbox 
                              checked={guest.plusOne}
                              onCheckedChange={(checked) => updateGuest(guest.id, 'plusOne', checked)}
                            />
                            <span className="text-sm text-purple-600">Acompanhante (+1)</span>
                          </div>
                          <Badge className={guest.status === 'confirmado' ? 'bg-green-400 text-white' : 'bg-yellow-400 text-white'}>
                            {guest.status === 'confirmado' ? 'Confirmado' : 'Pendente'}
                          </Badge>
                        </div>
                        <Button 
                          onClick={() => deleteGuest(guest.id)} 
                          variant="outline" 
                          size="sm" 
                          className="text-red-500 hover:text-red-600 border-red-300 hover:border-red-400 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Excluir
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-4 bg-gradient-to-r from-pink-100 to-purple-100 rounded-lg border border-pink-200">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-purple-700">{totalGuests}</div>
                      <div className="text-sm text-purple-600">Total de pessoas</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-green-600">{confirmedGuests}</div>
                      <div className="text-sm text-purple-600">Confirmados</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-yellow-600">{guests.length - confirmedGuests}</div>
                      <div className="text-sm text-purple-600">Pendentes</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-purple-700">{guests.filter(g => g.plusOne).length}</div>
                      <div className="text-sm text-purple-600">Com acompanhante</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tasks Tab - Múltiplas Tarefas */}
          <TabsContent value="tasks" className="space-y-6">
            <Card className="bg-white/80 backdrop-blur-sm shadow-lg border-pink-200/50">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2 text-purple-800">
                      <CheckSquare className="w-5 h-5 text-pink-500" />
                      Lista de Tarefas
                    </CardTitle>
                    <CardDescription className="text-purple-600">
                      Organize todas as tarefas do planejamento
                    </CardDescription>
                  </div>
                  <Button onClick={addTask} className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white">
                    <Plus className="w-4 h-4 mr-2" />
                    Adicionar Tarefa
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {tasks.map((task) => (
                    <div key={task.id} className="p-4 bg-gradient-to-r from-pink-50 to-purple-50 rounded-lg border border-pink-200">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label className="text-sm font-medium text-purple-700">Título da Tarefa</Label>
                          <Input
                            value={task.title}
                            onChange={(e) => updateTask(task.id, 'title', e.target.value)}
                            className="mt-1 border-pink-300 focus:ring-pink-500 focus:border-pink-500"
                            maxLength={300}
                          />
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-purple-700">Data de Vencimento</Label>
                          <Input
                            type="date"
                            value={task.dueDate}
                            onChange={(e) => updateTask(task.id, 'dueDate', e.target.value)}
                            className="mt-1 border-pink-300 focus:ring-pink-500 focus:border-pink-500"
                          />
                        </div>
                      </div>
                      <div className="mt-4">
                        <Label className="text-sm font-medium text-purple-700">Descrição</Label>
                        <Textarea
                          value={task.description}
                          onChange={(e) => updateTask(task.id, 'description', e.target.value)}
                          className="mt-1 border-pink-300 focus:ring-pink-500 focus:border-pink-500"
                          rows={2}
                          maxLength={1000}
                        />
                      </div>
                      <div className="flex items-center justify-between mt-4 pt-4 border-t border-pink-200">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2">
                            <Checkbox 
                              checked={task.completed}
                              onCheckedChange={() => toggleTaskComplete(task.id)}
                            />
                            <span className="text-sm text-purple-600">Concluída</span>
                          </div>
                          <Select value={task.priority} onValueChange={(value) => updateTask(task.id, 'priority', value)}>
                            <SelectTrigger className="w-32 border-pink-300 focus:ring-pink-500 focus:border-pink-500">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="low">Baixa</SelectItem>
                              <SelectItem value="medium">Média</SelectItem>
                              <SelectItem value="high">Alta</SelectItem>
                            </SelectContent>
                          </Select>
                          <div className={`w-3 h-3 rounded-full ${getPriorityColor(task.priority)}`}></div>
                        </div>
                        <Button 
                          onClick={() => deleteTask(task.id)} 
                          variant="outline" 
                          size="sm" 
                          className="text-red-500 hover:text-red-600 border-red-300 hover:border-red-400 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Excluir
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-4 bg-gradient-to-r from-pink-100 to-purple-100 rounded-lg border border-pink-200">
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className="font-semibold text-purple-800">Progresso Geral</h4>
                      <p className="text-sm text-purple-600">{completedTasks} de {tasks.length} tarefas concluídas</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-purple-700">
                        {taskProgress.toFixed(0)}%
                      </div>
                      <Progress value={taskProgress} className="w-24 h-2 mt-1" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Footer */}
        <div className="text-center mt-12 pb-8">
          <div className="flex items-center justify-center gap-2 text-purple-400">
            <Heart className="w-4 h-4 text-pink-400" />
            <span className="text-sm">Planeje seu casamento dos sonhos com amor e organização</span>
            <Heart className="w-4 h-4 text-pink-400" />
          </div>
        </div>
      </div>
    </div>
  )
}

// Componente Principal com Controle de Autenticação
export default function App() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Verificar sessão atual
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      setLoading(false)
    })

    // Escutar mudanças de autenticação
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      setLoading(false)
    })

    return () => subscription.unsubscribe()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-cyan-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500 mx-auto mb-4"></div>
          <p className="text-purple-600">Carregando...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return <LoginScreen />
  }

  return <WeddingPlannerApp user={user} />
}