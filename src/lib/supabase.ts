import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Funções utilitárias para interagir com o banco de dados

// WEDDING DATA - Função principal para salvar/carregar dados do casamento
export const weddingDataService = {
  // Carregar dados do usuário
  async getUserData(userId: string) {
    const { data, error } = await supabase
      .from('wedding_data')
      .select('*')
      .eq('user_id', userId)
      .single()
    
    if (error && error.code !== 'PGRST116') {
      throw error
    }
    return data
  },

  // Salvar/atualizar dados do usuário
  async saveUserData(userId: string, weddingData: any) {
    const { data, error } = await supabase
      .from('wedding_data')
      .upsert({
        user_id: userId,
        ...weddingData,
        updated_at: new Date().toISOString()
      }, { 
        onConflict: 'user_id',
        ignoreDuplicates: false 
      })
      .select()
      .single()
    
    if (error) throw error
    return data
  }
}