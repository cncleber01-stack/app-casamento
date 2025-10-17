// Tipos TypeScript para o banco de dados
export interface WeddingInfo {
  coupleNames: string
  weddingDate: string
  venue: string
  totalBudget: number
  eventDescription: string
}

export interface Vendor {
  id: string
  name: string
  category: string
  contact: string
  phone: string
  email: string
  price: number
  status: 'contacted' | 'booked' | 'paid'
}

export interface Guest {
  id: string
  name: string
  email: string
  phone: string
  confirmed: boolean
  status: 'pendente' | 'confirmado'
  plusOne: boolean
}

export interface Task {
  id: string
  title: string
  description: string
  dueDate: string
  completed: boolean
  priority: 'low' | 'medium' | 'high'
}

export interface Expense {
  id: string
  category: string
  description: string
  budgeted: number
  spent: number
  status: 'pending' | 'paid' | 'overdue'
}

export interface WeddingSummary {
  totalSpent: number
  budgetUsed: number
  confirmedGuests: number
  totalGuests: number
  completedTasks: number
  taskProgress: number
  daysUntilWedding: number
}

export interface WeddingData {
  id?: string
  user_id: string
  wedding_info: WeddingInfo
  vendors: Vendor[]
  guests: Guest[]
  tasks: Task[]
  expenses: Expense[]
  summary: WeddingSummary
  created_at?: string
  updated_at?: string
}

// Tipo para o banco de dados completo
export interface Database {
  public: {
    Tables: {
      wedding_data: {
        Row: WeddingData
        Insert: Omit<WeddingData, 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Omit<WeddingData, 'id' | 'created_at' | 'updated_at'>>
      }
    }
  }
}