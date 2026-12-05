export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: '14.18'
  }
  public: {
    Tables: {
      boards: {
        Row: { created_at: string; id: string; name: string; owner_id: string }
        Insert: { created_at?: string; id?: string; name: string; owner_id?: string }
        Update: { created_at?: string; id?: string; name?: string; owner_id?: string }
        Relationships: []
      }
      cards: {
        Row: {
          board_id: string
          category: Database['public']['Enums']['card_category'] | null
          column_id: string
          created_at: string
          created_by: string | null
          description: string
          due_date: string
          id: string
          position: number
          priority: Database['public']['Enums']['card_priority']
          title: string
          updated_at: string
        }
        Insert: {
          board_id: string
          category?: Database['public']['Enums']['card_category'] | null
          column_id: string
          created_at?: string
          created_by?: string | null
          description?: string
          due_date: string
          id?: string
          position?: number
          priority?: Database['public']['Enums']['card_priority']
          title: string
          updated_at?: string
        }
        Update: {
          board_id?: string
          category?: Database['public']['Enums']['card_category'] | null
          column_id?: string
          created_at?: string
          created_by?: string | null
          description?: string
          due_date?: string
          id?: string
          position?: number
          priority?: Database['public']['Enums']['card_priority']
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'cards_board_id_fkey'
            columns: ['board_id']
            isOneToOne: false
            referencedRelation: 'boards'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'cards_column_board_fk'
            columns: ['column_id', 'board_id']
            isOneToOne: false
            referencedRelation: 'columns'
            referencedColumns: ['id', 'board_id']
          },
        ]
      }
      columns: {
        Row: { board_id: string; id: string; position: number; title: string }
        Insert: { board_id: string; id?: string; position: number; title: string }
        Update: { board_id?: string; id?: string; position?: number; title?: string }
        Relationships: [
          {
            foreignKeyName: 'columns_board_id_fkey'
            columns: ['board_id']
            isOneToOne: false
            referencedRelation: 'boards'
            referencedColumns: ['id']
          },
        ]
      }
    }
    Views: { [_ in never]: never }
    Functions: { [_ in never]: never }
    Enums: {
      card_category: 'Design' | 'Bug' | 'Research'
      card_priority: 'High' | 'Medium' | 'Low'
    }
    CompositeTypes: { [_ in never]: never }
  }
}
