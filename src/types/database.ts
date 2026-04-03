export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      banner_designs: {
        Row: {
          created_at: string
          design_json: Json
          height_percent: number
          id: string
          is_active: boolean
          name: string
          slug: string
          sort_order: number
          thumbnail_url: string
        }
        Insert: {
          created_at?: string
          design_json: Json
          height_percent?: number
          id?: string
          is_active?: boolean
          name: string
          slug: string
          sort_order?: number
          thumbnail_url: string
        }
        Update: {
          created_at?: string
          design_json?: Json
          height_percent?: number
          id?: string
          is_active?: boolean
          name?: string
          slug?: string
          sort_order?: number
          thumbnail_url?: string
        }
        Relationships: []
      }
      company_profiles: {
        Row: {
          city: string | null
          company_name: string | null
          created_at: string
          id: string
          logo_url: string | null
          phone: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          city?: string | null
          company_name?: string | null
          created_at?: string
          id?: string
          logo_url?: string | null
          phone?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          city?: string | null
          company_name?: string | null
          created_at?: string
          id?: string
          logo_url?: string | null
          phone?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "company_profiles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      downloads: {
        Row: {
          banner_id: string | null
          created_at: string
          had_watermark: boolean
          id: string
          profile_mode: string
          template_id: string
          user_id: string
        }
        Insert: {
          banner_id?: string | null
          created_at?: string
          had_watermark?: boolean
          id?: string
          profile_mode: string
          template_id: string
          user_id: string
        }
        Update: {
          banner_id?: string | null
          created_at?: string
          had_watermark?: boolean
          id?: string
          profile_mode?: string
          template_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "downloads_banner_id_fkey"
            columns: ["banner_id"]
            isOneToOne: false
            referencedRelation: "banner_designs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "downloads_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "templates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "downloads_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      favorites: {
        Row: {
          created_at: string
          id: string
          template_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          template_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          template_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "favorites_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "templates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "favorites_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      person_profiles: {
        Row: {
          city: string | null
          created_at: string
          designation: string | null
          id: string
          name: string
          phone: string | null
          photo_url: string | null
          social_handle: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          city?: string | null
          created_at?: string
          designation?: string | null
          id?: string
          name: string
          phone?: string | null
          photo_url?: string | null
          social_handle?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          city?: string | null
          created_at?: string
          designation?: string | null
          id?: string
          name?: string
          phone?: string | null
          photo_url?: string | null
          social_handle?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "person_profiles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      shares: {
        Row: {
          created_at: string
          id: string
          platform: string
          template_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          platform: string
          template_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          platform?: string
          template_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "shares_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "templates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shares_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      template_views: {
        Row: {
          created_at: string
          id: string
          template_id: string
          user_id: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          template_id: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          template_id?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "template_views_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "templates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "template_views_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      templates: {
        Row: {
          category: string
          created_at: string
          download_count: number
          event: string | null
          event_date: string | null
          event_recurrence: string | null
          id: string
          is_active: boolean
          is_premium: boolean
          languages: string[] | null
          orientation: string | null
          religion: string
          slug: string
          sort_order: number
          tags: string[] | null
          template_json_path: string
          thumbnail_url: string
          title_en: string | null
          title_hi: string | null
          view_count: number
        }
        Insert: {
          category: string
          created_at?: string
          download_count?: number
          event?: string | null
          event_date?: string | null
          event_recurrence?: string | null
          id?: string
          is_active?: boolean
          is_premium?: boolean
          languages?: string[] | null
          orientation?: string | null
          religion?: string
          slug: string
          sort_order?: number
          tags?: string[] | null
          template_json_path: string
          thumbnail_url: string
          title_en?: string | null
          title_hi?: string | null
          view_count?: number
        }
        Update: {
          category?: string
          created_at?: string
          download_count?: number
          event?: string | null
          event_date?: string | null
          event_recurrence?: string | null
          id?: string
          is_active?: boolean
          is_premium?: boolean
          languages?: string[] | null
          orientation?: string | null
          religion?: string
          slug?: string
          sort_order?: number
          tags?: string[] | null
          template_json_path?: string
          thumbnail_url?: string
          title_en?: string | null
          title_hi?: string | null
          view_count?: number
        }
        Relationships: []
      }
      users: {
        Row: {
          created_at: string
          daily_downloads: number
          email: string | null
          google_id: string
          id: string
          language: string
          last_download_date: string | null
          name: string
          onboarding_completed: boolean
          primary_mode: string
          religion: string
          selected_banner_id: string | null
          theme: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          daily_downloads?: number
          email?: string | null
          google_id: string
          id?: string
          language?: string
          last_download_date?: string | null
          name: string
          onboarding_completed?: boolean
          primary_mode?: string
          religion?: string
          selected_banner_id?: string | null
          theme?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          daily_downloads?: number
          email?: string | null
          google_id?: string
          id?: string
          language?: string
          last_download_date?: string | null
          name?: string
          onboarding_completed?: boolean
          primary_mode?: string
          religion?: string
          selected_banner_id?: string | null
          theme?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type PublicSchema = Database[Extract<keyof Database, "public">]

export type Tables<
  PublicTableNameOrOptions extends
    | keyof (PublicSchema["Tables"] & PublicSchema["Views"])
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
        Database[PublicTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
      Database[PublicTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : PublicTableNameOrOptions extends keyof (PublicSchema["Tables"] &
        PublicSchema["Views"])
    ? (PublicSchema["Tables"] &
        PublicSchema["Views"])[PublicTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  PublicTableNameOrOptions extends
    | keyof PublicSchema["Tables"]
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : PublicTableNameOrOptions extends keyof PublicSchema["Tables"]
    ? PublicSchema["Tables"][PublicTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  PublicTableNameOrOptions extends
    | keyof PublicSchema["Tables"]
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : PublicTableNameOrOptions extends keyof PublicSchema["Tables"]
    ? PublicSchema["Tables"][PublicTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  PublicEnumNameOrOptions extends
    | keyof PublicSchema["Enums"]
    | { schema: keyof Database },
  EnumName extends PublicEnumNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = PublicEnumNameOrOptions extends { schema: keyof Database }
  ? Database[PublicEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : PublicEnumNameOrOptions extends keyof PublicSchema["Enums"]
    ? PublicSchema["Enums"][PublicEnumNameOrOptions]
    : never