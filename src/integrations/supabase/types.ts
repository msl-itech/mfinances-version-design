export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      chatbot_events: {
        Row: {
          created_at: string
          event_type: string
          id: string
          is_test: boolean
          page_path: string | null
          session_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_type: string
          id?: string
          is_test?: boolean
          page_path?: string | null
          session_id: string
        }
        Update: {
          created_at?: string
          event_type?: string
          id?: string
          is_test?: boolean
          page_path?: string | null
          session_id?: string
        }
        Relationships: []
      }
      chatbot_questions: {
        Row: {
          article_paths: string[]
          created_at: string
          guard_status: string | null
          has_article: boolean
          id: string
          is_test: boolean
          page_path: string | null
          prompt_version: string | null
          question: string
          session_id: string
        }
        ComputedFields: never
        Insert: {
          article_paths?: string[]
          created_at?: string
          guard_status?: string | null
          has_article?: boolean
          id?: string
          is_test?: boolean
          page_path?: string | null
          prompt_version?: string | null
          question: string
          session_id: string
        }
        Update: {
          article_paths?: string[]
          created_at?: string
          guard_status?: string | null
          has_article?: boolean
          id?: string
          is_test?: boolean
          page_path?: string | null
          prompt_version?: string | null
          question?: string
          session_id?: string
        }
        Relationships: []
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      google_reviews: {
        Row: {
          comment: string | null
          create_time: string | null
          last_seen_at: string
          missing_sync_count: number
          rating: number
          review_id: string
          reviewer_name: string
          synced_at: string
          update_time: string | null
        }
        ComputedFields: never
        Insert: {
          comment?: string | null
          create_time?: string | null
          last_seen_at?: string
          missing_sync_count?: number
          rating: number
          review_id: string
          reviewer_name: string
          synced_at?: string
          update_time?: string | null
        }
        Update: {
          comment?: string | null
          create_time?: string | null
          last_seen_at?: string
          missing_sync_count?: number
          rating?: number
          review_id?: string
          reviewer_name?: string
          synced_at?: string
          update_time?: string | null
        }
        Relationships: []
      }
      google_reviews_summary: {
        Row: {
          average_rating: number | null
          id: number
          last_attempt_at: string | null
          last_error: string | null
          last_synced_at: string | null
          location_name: string | null
          total_review_count: number | null
        }
        ComputedFields: never
        Insert: {
          average_rating?: number | null
          id?: number
          last_attempt_at?: string | null
          last_error?: string | null
          last_synced_at?: string | null
          location_name?: string | null
          total_review_count?: number | null
        }
        Update: {
          average_rating?: number | null
          id?: number
          last_attempt_at?: string | null
          last_error?: string | null
          last_synced_at?: string | null
          location_name?: string | null
          total_review_count?: number | null
        }
        Relationships: []
      }
      link_check_runs: {
        Row: {
          broken: NonNullable<Json>
          checked_at: string
          id: string
          links_checked: number
          pages_checked: number
        }
        ComputedFields: never
        Insert: {
          broken?: NonNullable<Json>
          checked_at?: string
          id?: string
          links_checked?: number
          pages_checked?: number
        }
        Update: {
          broken?: NonNullable<Json>
          checked_at?: string
          id?: string
          links_checked?: number
          pages_checked?: number
        }
        Relationships: []
      }
      link_check_settings: {
        Row: {
          cron_secret: string
          id: boolean
        }
        ComputedFields: never
        Insert: {
          cron_secret?: string
          id?: boolean
        }
        Update: {
          cron_secret?: string
          id?: boolean
        }
        Relationships: []
      }
      sequence_enrollments: {
        Row: {
          created_at: string
          current_step: number
          email: string
          enrolled_at: string
          first_name: string | null
          id: string
          last_sent_at: string | null
          next_send_at: string
          result_html: string | null
          sequence: string
          status: string
          stop_reason: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_step?: number
          email: string
          enrolled_at?: string
          first_name?: string | null
          id?: string
          last_sent_at?: string | null
          next_send_at?: string
          result_html?: string | null
          sequence: string
          status?: string
          stop_reason?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          current_step?: number
          email?: string
          enrolled_at?: string
          first_name?: string | null
          id?: string
          last_sent_at?: string | null
          next_send_at?: string
          result_html?: string | null
          sequence?: string
          status?: string
          stop_reason?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      delete_email: {
        Args: { message_id: number; queue_name: string }
        Returns: boolean
      }
      enqueue_email: {
        Args: { payload: Json; queue_name: string }
        Returns: number
      }
      mark_missing_google_reviews: {
        Args: { present_ids: string[] }
        Returns: number
      }
      move_to_dlq: {
        Args: {
          dlq_name: string
          message_id: number
          payload: Json
          source_queue: string
        }
        Returns: number
      }
      purge_old_chatbot_questions: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      read_email_batch: {
        Args: { batch_size: number; queue_name: string; vt: number }
        Returns: {
          message: Json
          msg_id: number
          read_ct: number
        }[]
      }
      verify_google_reviews_sync_secret: {
        Args: { candidate: string }
        Returns: boolean
      }
      verify_link_check_secret: {
        Args: { candidate: string }
        Returns: boolean
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
