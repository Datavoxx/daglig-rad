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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      ai_feedback: {
        Row: {
          comment: string | null
          conversation_id: string | null
          created_at: string | null
          id: string
          rating: number
          task_type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          comment?: string | null
          conversation_id?: string | null
          created_at?: string | null
          id?: string
          rating: number
          task_type: string
          user_id: string
        }
        Update: {
          comment?: string | null
          conversation_id?: string | null
          created_at?: string | null
          id?: string
          rating?: number
          task_type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_feedback_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "assistant_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_usage_logs: {
        Row: {
          cost_estimate: number | null
          created_at: string
          function_name: string
          id: string
          input_size: number | null
          model: string | null
          output_size: number | null
          response_time_ms: number | null
          tokens_in: number | null
          tokens_out: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cost_estimate?: number | null
          created_at?: string
          function_name: string
          id?: string
          input_size?: number | null
          model?: string | null
          output_size?: number | null
          response_time_ms?: number | null
          tokens_in?: number | null
          tokens_out?: number | null
          user_id: string
        }
        Update: {
          cost_estimate?: number | null
          created_at?: string
          function_name?: string
          id?: string
          input_size?: number | null
          model?: string | null
          output_size?: number | null
          response_time_ms?: number | null
          tokens_in?: number | null
          tokens_out?: number | null
          user_id?: string
        }
        Relationships: []
      }
      article_categories: {
        Row: {
          created_at: string | null
          id: string
          is_active: boolean | null
          name: string
          sort_order: number | null
          type: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          sort_order?: number | null
          type?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          sort_order?: number | null
          type?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      articles: {
        Row: {
          article_category: string | null
          created_at: string | null
          customer_price: number | null
          default_price: number | null
          description: string | null
          id: string
          is_active: boolean | null
          name: string
          sort_order: number | null
          unit: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          article_category?: string | null
          created_at?: string | null
          customer_price?: number | null
          default_price?: number | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          sort_order?: number | null
          unit?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          article_category?: string | null
          created_at?: string | null
          customer_price?: number | null
          default_price?: number | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          sort_order?: number | null
          unit?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      assistant_conversations: {
        Row: {
          context: Json | null
          created_at: string
          id: string
          messages: NonNullable<Json>
          title: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          context?: Json | null
          created_at?: string
          id?: string
          messages?: NonNullable<Json>
          title?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          context?: Json | null
          created_at?: string
          id?: string
          messages?: NonNullable<Json>
          title?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      attendance_qr_tokens: {
        Row: {
          created_at: string | null
          created_by: string
          id: string
          project_id: string
          token: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          created_by: string
          id?: string
          project_id: string
          token?: string
        }
        Update: {
          created_at?: string | null
          created_by?: string
          id?: string
          project_id?: string
          token?: string
        }
        Relationships: [
          {
            foreignKeyName: "attendance_qr_tokens_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      attendance_records: {
        Row: {
          check_in: string
          check_out: string | null
          created_at: string | null
          employer_id: string
          guest_name: string | null
          id: string
          project_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          check_in?: string
          check_out?: string | null
          created_at?: string | null
          employer_id: string
          guest_name?: string | null
          id?: string
          project_id: string
          user_id: string
        }
        Update: {
          check_in?: string
          check_out?: string | null
          created_at?: string | null
          employer_id?: string
          guest_name?: string | null
          id?: string
          project_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "attendance_records_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      billing_types: {
        Row: {
          abbreviation: string
          billing_category: string | null
          created_at: string | null
          hourly_rate: number | null
          id: string
          is_active: boolean | null
          name: string
          sort_order: number | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          abbreviation: string
          billing_category?: string | null
          created_at?: string | null
          hourly_rate?: number | null
          id?: string
          is_active?: boolean | null
          name: string
          sort_order?: number | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          abbreviation?: string
          billing_category?: string | null
          created_at?: string | null
          hourly_rate?: number | null
          id?: string
          is_active?: boolean | null
          name?: string
          sort_order?: number | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      company_settings: {
        Row: {
          address: string | null
          bankgiro: string | null
          city: string | null
          company_name: string | null
          contact_person: string | null
          contact_phone: string | null
          created_at: string | null
          email: string | null
          f_skatt: boolean | null
          id: string
          logo_url: string | null
          momsregnr: string | null
          org_number: string | null
          organization_name: string | null
          payroll_provider: string | null
          phone: string | null
          postal_code: string | null
          updated_at: string | null
          user_id: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          bankgiro?: string | null
          city?: string | null
          company_name?: string | null
          contact_person?: string | null
          contact_phone?: string | null
          created_at?: string | null
          email?: string | null
          f_skatt?: boolean | null
          id?: string
          logo_url?: string | null
          momsregnr?: string | null
          org_number?: string | null
          organization_name?: string | null
          payroll_provider?: string | null
          phone?: string | null
          postal_code?: string | null
          updated_at?: string | null
          user_id: string
          website?: string | null
        }
        Update: {
          address?: string | null
          bankgiro?: string | null
          city?: string | null
          company_name?: string | null
          contact_person?: string | null
          contact_phone?: string | null
          created_at?: string | null
          email?: string | null
          f_skatt?: boolean | null
          id?: string
          logo_url?: string | null
          momsregnr?: string | null
          org_number?: string | null
          organization_name?: string | null
          payroll_provider?: string | null
          phone?: string | null
          postal_code?: string | null
          updated_at?: string | null
          user_id?: string
          website?: string | null
        }
        Relationships: []
      }
      customer_invoices: {
        Row: {
          created_at: string
          customer_id: string | null
          due_date: string
          id: string
          invoice_date: string
          invoice_number: string | null
          notes: string | null
          payment_terms: string | null
          project_id: string | null
          rows: NonNullable<Json>
          status: string
          total_ex_vat: number
          total_inc_vat: number
          updated_at: string
          user_id: string
          vat_amount: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_id?: string | null
          due_date?: string
          id?: string
          invoice_date?: string
          invoice_number?: string | null
          notes?: string | null
          payment_terms?: string | null
          project_id?: string | null
          rows?: NonNullable<Json>
          status?: string
          total_ex_vat?: number
          total_inc_vat?: number
          updated_at?: string
          user_id: string
          vat_amount?: number
        }
        Update: {
          created_at?: string
          customer_id?: string | null
          due_date?: string
          id?: string
          invoice_date?: string
          invoice_number?: string | null
          notes?: string | null
          payment_terms?: string | null
          project_id?: string | null
          rows?: NonNullable<Json>
          status?: string
          total_ex_vat?: number
          total_inc_vat?: number
          updated_at?: string
          user_id?: string
          vat_amount?: number
        }
        Relationships: [
          {
            foreignKeyName: "customer_invoices_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_invoices_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      customers: {
        Row: {
          address: string | null
          city: string | null
          created_at: string | null
          customer_number: string | null
          customer_type: string | null
          email: string | null
          id: string
          invoice_address: string | null
          latitude: number | null
          longitude: number | null
          mobile: string | null
          name: string
          notes: string | null
          org_number: string | null
          phone: string | null
          postal_code: string | null
          updated_at: string | null
          user_id: string
          visit_address: string | null
          website: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          city?: string | null
          created_at?: string | null
          customer_number?: string | null
          customer_type?: string | null
          email?: string | null
          id?: string
          invoice_address?: string | null
          latitude?: number | null
          longitude?: number | null
          mobile?: string | null
          name: string
          notes?: string | null
          org_number?: string | null
          phone?: string | null
          postal_code?: string | null
          updated_at?: string | null
          user_id: string
          visit_address?: string | null
          website?: string | null
        }
        Update: {
          address?: string | null
          city?: string | null
          created_at?: string | null
          customer_number?: string | null
          customer_type?: string | null
          email?: string | null
          id?: string
          invoice_address?: string | null
          latitude?: number | null
          longitude?: number | null
          mobile?: string | null
          name?: string
          notes?: string | null
          org_number?: string | null
          phone?: string | null
          postal_code?: string | null
          updated_at?: string | null
          user_id?: string
          visit_address?: string | null
          website?: string | null
        }
        Relationships: []
      }
      daily_reports: {
        Row: {
          ata: Json | null
          confidence_overall: number | null
          created_at: string | null
          deviations: Json | null
          extra_work: string[] | null
          headcount: number | null
          hours_per_person: number | null
          id: string
          low_confidence_fields: string[] | null
          materials_delivered: string[] | null
          materials_missing: string[] | null
          notes: string | null
          original_transcript: string | null
          project_id: string
          report_date: string
          roles: string[] | null
          total_hours: number | null
          updated_at: string | null
          user_id: string | null
          work_items: string[] | null
        }
        ComputedFields: never
        Insert: {
          ata?: Json | null
          confidence_overall?: number | null
          created_at?: string | null
          deviations?: Json | null
          extra_work?: string[] | null
          headcount?: number | null
          hours_per_person?: number | null
          id?: string
          low_confidence_fields?: string[] | null
          materials_delivered?: string[] | null
          materials_missing?: string[] | null
          notes?: string | null
          original_transcript?: string | null
          project_id: string
          report_date?: string
          roles?: string[] | null
          total_hours?: number | null
          updated_at?: string | null
          user_id?: string | null
          work_items?: string[] | null
        }
        Update: {
          ata?: Json | null
          confidence_overall?: number | null
          created_at?: string | null
          deviations?: Json | null
          extra_work?: string[] | null
          headcount?: number | null
          hours_per_person?: number | null
          id?: string
          low_confidence_fields?: string[] | null
          materials_delivered?: string[] | null
          materials_missing?: string[] | null
          notes?: string | null
          original_transcript?: string | null
          project_id?: string
          report_date?: string
          roles?: string[] | null
          total_hours?: number | null
          updated_at?: string | null
          user_id?: string | null
          work_items?: string[] | null
        }
        Relationships: [
          {
            foreignKeyName: "daily_reports_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      document_folders: {
        Row: {
          created_at: string
          id: string
          name: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      documents: {
        Row: {
          content: NonNullable<Json>
          created_at: string
          created_by: string
          customer_id: string | null
          folder_id: string | null
          id: string
          plain_text: string | null
          project_id: string | null
          title: string
          updated_at: string
          updated_by: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content?: NonNullable<Json>
          created_at?: string
          created_by: string
          customer_id?: string | null
          folder_id?: string | null
          id?: string
          plain_text?: string | null
          project_id?: string | null
          title?: string
          updated_at?: string
          updated_by?: string | null
          user_id: string
        }
        Update: {
          content?: NonNullable<Json>
          created_at?: string
          created_by?: string
          customer_id?: string | null
          folder_id?: string | null
          id?: string
          plain_text?: string | null
          project_id?: string | null
          title?: string
          updated_at?: string
          updated_by?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "documents_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "documents_folder_id_fkey"
            columns: ["folder_id"]
            isOneToOne: false
            referencedRelation: "document_folders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "documents_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      employee_invitations: {
        Row: {
          accepted_at: string | null
          created_at: string | null
          email: string
          employee_id: string
          employee_role: string
          expires_at: string
          id: string
          invited_by: string
          organization_name: string | null
          token: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          created_at?: string | null
          email: string
          employee_id: string
          employee_role?: string
          expires_at?: string
          id?: string
          invited_by: string
          organization_name?: string | null
          token: string
        }
        Update: {
          accepted_at?: string | null
          created_at?: string | null
          email?: string
          employee_id?: string
          employee_role?: string
          expires_at?: string
          id?: string
          invited_by?: string
          organization_name?: string | null
          token?: string
        }
        Relationships: [
          {
            foreignKeyName: "employee_invitations_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
        ]
      }
      employees: {
        Row: {
          created_at: string
          email: string | null
          employee_role: string
          employment_number: string | null
          fortnox_employee_id: string | null
          hourly_rate: number | null
          id: string
          invitation_status: string | null
          is_active: boolean | null
          linked_user_id: string | null
          name: string
          personal_number: string | null
          phone: string | null
          role: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          employee_role?: string
          employment_number?: string | null
          fortnox_employee_id?: string | null
          hourly_rate?: number | null
          id?: string
          invitation_status?: string | null
          is_active?: boolean | null
          linked_user_id?: string | null
          name: string
          personal_number?: string | null
          phone?: string | null
          role?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          email?: string | null
          employee_role?: string
          employment_number?: string | null
          fortnox_employee_id?: string | null
          hourly_rate?: number | null
          id?: string
          invitation_status?: string | null
          is_active?: boolean | null
          linked_user_id?: string | null
          name?: string
          personal_number?: string | null
          phone?: string | null
          role?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      estimate_addons: {
        Row: {
          created_at: string | null
          description: string | null
          estimate_id: string
          id: string
          is_selected: boolean | null
          item_data: Json | null
          name: string
          price: number
          sort_order: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          estimate_id: string
          id?: string
          is_selected?: boolean | null
          item_data?: Json | null
          name: string
          price?: number
          sort_order?: number | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          estimate_id?: string
          id?: string
          is_selected?: boolean | null
          item_data?: Json | null
          name?: string
          price?: number
          sort_order?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "estimate_addons_estimate_id_fkey"
            columns: ["estimate_id"]
            isOneToOne: false
            referencedRelation: "project_estimates"
            referencedColumns: ["id"]
          },
        ]
      }
      estimate_items: {
        Row: {
          article: string | null
          comment: string | null
          created_at: string | null
          description: string | null
          estimate_id: string
          hours: number | null
          id: string
          markup_percent: number | null
          moment: string
          quantity: number | null
          rot_eligible: boolean | null
          show_only_total: boolean | null
          sort_order: number
          subtotal: number | null
          type: string
          uncertainty: string | null
          unit: string | null
          unit_price: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          article?: string | null
          comment?: string | null
          created_at?: string | null
          description?: string | null
          estimate_id: string
          hours?: number | null
          id?: string
          markup_percent?: number | null
          moment: string
          quantity?: number | null
          rot_eligible?: boolean | null
          show_only_total?: boolean | null
          sort_order?: number
          subtotal?: number | null
          type: string
          uncertainty?: string | null
          unit?: string | null
          unit_price?: number | null
          updated_at?: string | null
        }
        Update: {
          article?: string | null
          comment?: string | null
          created_at?: string | null
          description?: string | null
          estimate_id?: string
          hours?: number | null
          id?: string
          markup_percent?: number | null
          moment?: string
          quantity?: number | null
          rot_eligible?: boolean | null
          show_only_total?: boolean | null
          sort_order?: number
          subtotal?: number | null
          type?: string
          uncertainty?: string | null
          unit?: string | null
          unit_price?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "estimate_items_estimate_id_fkey"
            columns: ["estimate_id"]
            isOneToOne: false
            referencedRelation: "project_estimates"
            referencedColumns: ["id"]
          },
        ]
      }
      estimate_share_links: {
        Row: {
          created_at: string | null
          estimate_id: string
          expires_at: string | null
          id: string
          token: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          estimate_id: string
          expires_at?: string | null
          id?: string
          token?: string
        }
        Update: {
          created_at?: string | null
          estimate_id?: string
          expires_at?: string | null
          id?: string
          token?: string
        }
        Relationships: [
          {
            foreignKeyName: "estimate_share_links_estimate_id_fkey"
            columns: ["estimate_id"]
            isOneToOne: false
            referencedRelation: "project_estimates"
            referencedColumns: ["id"]
          },
        ]
      }
      estimate_templates: {
        Row: {
          cost_library: Json | null
          created_at: string | null
          description: string | null
          establishment_cost: number | null
          hourly_rates: Json | null
          id: string
          material_spill_percent: number | null
          name: string
          overhead_percent: number | null
          profit_percent: number | null
          risk_percent: number | null
          updated_at: string | null
          user_id: string
          vat_percent: number | null
          work_items: Json | null
        }
        ComputedFields: never
        Insert: {
          cost_library?: Json | null
          created_at?: string | null
          description?: string | null
          establishment_cost?: number | null
          hourly_rates?: Json | null
          id?: string
          material_spill_percent?: number | null
          name: string
          overhead_percent?: number | null
          profit_percent?: number | null
          risk_percent?: number | null
          updated_at?: string | null
          user_id: string
          vat_percent?: number | null
          work_items?: Json | null
        }
        Update: {
          cost_library?: Json | null
          created_at?: string | null
          description?: string | null
          establishment_cost?: number | null
          hourly_rates?: Json | null
          id?: string
          material_spill_percent?: number | null
          name?: string
          overhead_percent?: number | null
          profit_percent?: number | null
          risk_percent?: number | null
          updated_at?: string | null
          user_id?: string
          vat_percent?: number | null
          work_items?: Json | null
        }
        Relationships: []
      }
      estimate_text_templates: {
        Row: {
          content: string
          created_at: string | null
          id: string
          is_default: boolean | null
          name: string
          type: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string | null
          id?: string
          is_default?: boolean | null
          name: string
          type: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string | null
          id?: string
          is_default?: boolean | null
          name?: string
          type?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      guide_leads: {
        Row: {
          created_at: string | null
          downloaded_at: string | null
          email: string
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          downloaded_at?: string | null
          email: string
          id?: string
          name: string
        }
        Update: {
          created_at?: string | null
          downloaded_at?: string | null
          email?: string
          id?: string
          name?: string
        }
        Relationships: []
      }
      inspection_files: {
        Row: {
          checkpoint_index: number | null
          created_at: string
          file_name: string
          file_size: number | null
          file_type: string | null
          id: string
          inspection_id: string
          storage_path: string
        }
        ComputedFields: never
        Insert: {
          checkpoint_index?: number | null
          created_at?: string
          file_name: string
          file_size?: number | null
          file_type?: string | null
          id?: string
          inspection_id: string
          storage_path: string
        }
        Update: {
          checkpoint_index?: number | null
          created_at?: string
          file_name?: string
          file_size?: number | null
          file_type?: string | null
          id?: string
          inspection_id?: string
          storage_path?: string
        }
        Relationships: [
          {
            foreignKeyName: "inspection_files_inspection_id_fkey"
            columns: ["inspection_id"]
            isOneToOne: false
            referencedRelation: "inspections"
            referencedColumns: ["id"]
          },
        ]
      }
      inspection_share_links: {
        Row: {
          created_at: string
          expires_at: string | null
          id: string
          inspection_id: string
          token: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at?: string | null
          id?: string
          inspection_id: string
          token?: string
        }
        Update: {
          created_at?: string
          expires_at?: string | null
          id?: string
          inspection_id?: string
          token?: string
        }
        Relationships: [
          {
            foreignKeyName: "inspection_share_links_inspection_id_fkey"
            columns: ["inspection_id"]
            isOneToOne: false
            referencedRelation: "inspections"
            referencedColumns: ["id"]
          },
        ]
      }
      inspection_templates: {
        Row: {
          category: string
          checkpoints: NonNullable<Json>
          created_at: string
          description: string | null
          id: string
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category: string
          checkpoints?: NonNullable<Json>
          created_at?: string
          description?: string | null
          id?: string
          name: string
          updated_at?: string
        }
        Update: {
          category?: string
          checkpoints?: NonNullable<Json>
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      inspections: {
        Row: {
          checkpoints: NonNullable<Json>
          created_at: string
          id: string
          inspection_date: string
          inspector_company: string | null
          inspector_name: string | null
          notes: string | null
          original_transcript: string | null
          project_id: string
          signature_data: string | null
          status: string
          template_category: string
          template_id: string | null
          template_name: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          checkpoints?: NonNullable<Json>
          created_at?: string
          id?: string
          inspection_date?: string
          inspector_company?: string | null
          inspector_name?: string | null
          notes?: string | null
          original_transcript?: string | null
          project_id: string
          signature_data?: string | null
          status?: string
          template_category: string
          template_id?: string | null
          template_name: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          checkpoints?: NonNullable<Json>
          created_at?: string
          id?: string
          inspection_date?: string
          inspector_company?: string | null
          inspector_name?: string | null
          notes?: string | null
          original_transcript?: string | null
          project_id?: string
          signature_data?: string | null
          status?: string
          template_category?: string
          template_id?: string | null
          template_name?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "inspections_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inspections_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "inspection_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      payroll_exports: {
        Row: {
          created_at: string | null
          employee_count: number | null
          entry_count: number | null
          export_format: string | null
          exported_at: string | null
          file_name: string | null
          id: string
          pdf_url: string | null
          period_id: string | null
          provider: string | null
          total_hours: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          employee_count?: number | null
          entry_count?: number | null
          export_format?: string | null
          exported_at?: string | null
          file_name?: string | null
          id?: string
          pdf_url?: string | null
          period_id?: string | null
          provider?: string | null
          total_hours?: number | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          employee_count?: number | null
          entry_count?: number | null
          export_format?: string | null
          exported_at?: string | null
          file_name?: string | null
          id?: string
          pdf_url?: string | null
          period_id?: string | null
          provider?: string | null
          total_hours?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "payroll_exports_period_id_fkey"
            columns: ["period_id"]
            isOneToOne: false
            referencedRelation: "payroll_periods"
            referencedColumns: ["id"]
          },
        ]
      }
      payroll_periods: {
        Row: {
          created_at: string | null
          id: string
          locked_at: string | null
          locked_by: string | null
          period_end: string
          period_start: string
          status: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          locked_at?: string | null
          locked_by?: string | null
          period_end: string
          period_start: string
          status?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          locked_at?: string | null
          locked_by?: string | null
          period_end?: string
          period_start?: string
          status?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      plan_share_links: {
        Row: {
          created_at: string | null
          expires_at: string | null
          id: string
          project_id: string
          token: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          expires_at?: string | null
          id?: string
          project_id: string
          token?: string
        }
        Update: {
          created_at?: string | null
          expires_at?: string | null
          id?: string
          project_id?: string
          token?: string
        }
        Relationships: [
          {
            foreignKeyName: "plan_share_links_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string | null
          email: string | null
          full_name: string | null
          id: string
          industry: string | null
          phone: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string | null
          email?: string | null
          full_name?: string | null
          id: string
          industry?: string | null
          phone?: string | null
          updated_at?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string | null
          email?: string | null
          full_name?: string | null
          id?: string
          industry?: string | null
          phone?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      project_ata: {
        Row: {
          article: string | null
          ata_number: string | null
          created_at: string | null
          description: string
          estimated_cost: number | null
          estimated_hours: number | null
          id: string
          project_id: string
          quantity: number | null
          reason: string | null
          rot_eligible: boolean | null
          show_only_total: boolean | null
          sort_order: number | null
          status: string | null
          subtotal: number | null
          unit: string | null
          unit_price: number | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          article?: string | null
          ata_number?: string | null
          created_at?: string | null
          description: string
          estimated_cost?: number | null
          estimated_hours?: number | null
          id?: string
          project_id: string
          quantity?: number | null
          reason?: string | null
          rot_eligible?: boolean | null
          show_only_total?: boolean | null
          sort_order?: number | null
          status?: string | null
          subtotal?: number | null
          unit?: string | null
          unit_price?: number | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          article?: string | null
          ata_number?: string | null
          created_at?: string | null
          description?: string
          estimated_cost?: number | null
          estimated_hours?: number | null
          id?: string
          project_id?: string
          quantity?: number | null
          reason?: string | null
          rot_eligible?: boolean | null
          show_only_total?: boolean | null
          sort_order?: number | null
          status?: string | null
          subtotal?: number | null
          unit?: string | null
          unit_price?: number | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_ata_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      project_estimates: {
        Row: {
          assumptions: Json | null
          closing_text: string | null
          conditions: Json | null
          created_at: string | null
          hide_unit_price: boolean
          id: string
          introduction_text: string | null
          labor_cost: number | null
          logo_url: string | null
          manual_address: string | null
          manual_city: string | null
          manual_client_name: string | null
          manual_latitude: number | null
          manual_longitude: number | null
          manual_postal_code: string | null
          manual_project_name: string | null
          markup_percent: number | null
          material_cost: number | null
          notes: string | null
          offer_number: string | null
          original_transcript: string | null
          our_reference: string | null
          our_reference_phone: string | null
          payment_terms: string | null
          payment_terms_days: number
          project_id: string | null
          rot_enabled: boolean | null
          rot_percent: number | null
          round_total: boolean
          rut_enabled: boolean | null
          rut_percent: number | null
          scope: string | null
          status: string
          subcontractor_cost: number | null
          template_id: string | null
          total_excl_vat: number | null
          total_incl_vat: number | null
          uncertainties: Json | null
          updated_at: string | null
          user_id: string | null
          valid_days: number | null
          vat_percent: number
          version: number
        }
        ComputedFields: never
        Insert: {
          assumptions?: Json | null
          closing_text?: string | null
          conditions?: Json | null
          created_at?: string | null
          hide_unit_price?: boolean
          id?: string
          introduction_text?: string | null
          labor_cost?: number | null
          logo_url?: string | null
          manual_address?: string | null
          manual_city?: string | null
          manual_client_name?: string | null
          manual_latitude?: number | null
          manual_longitude?: number | null
          manual_postal_code?: string | null
          manual_project_name?: string | null
          markup_percent?: number | null
          material_cost?: number | null
          notes?: string | null
          offer_number?: string | null
          original_transcript?: string | null
          our_reference?: string | null
          our_reference_phone?: string | null
          payment_terms?: string | null
          payment_terms_days?: number
          project_id?: string | null
          rot_enabled?: boolean | null
          rot_percent?: number | null
          round_total?: boolean
          rut_enabled?: boolean | null
          rut_percent?: number | null
          scope?: string | null
          status?: string
          subcontractor_cost?: number | null
          template_id?: string | null
          total_excl_vat?: number | null
          total_incl_vat?: number | null
          uncertainties?: Json | null
          updated_at?: string | null
          user_id?: string | null
          valid_days?: number | null
          vat_percent?: number
          version?: number
        }
        Update: {
          assumptions?: Json | null
          closing_text?: string | null
          conditions?: Json | null
          created_at?: string | null
          hide_unit_price?: boolean
          id?: string
          introduction_text?: string | null
          labor_cost?: number | null
          logo_url?: string | null
          manual_address?: string | null
          manual_city?: string | null
          manual_client_name?: string | null
          manual_latitude?: number | null
          manual_longitude?: number | null
          manual_postal_code?: string | null
          manual_project_name?: string | null
          markup_percent?: number | null
          material_cost?: number | null
          notes?: string | null
          offer_number?: string | null
          original_transcript?: string | null
          our_reference?: string | null
          our_reference_phone?: string | null
          payment_terms?: string | null
          payment_terms_days?: number
          project_id?: string | null
          rot_enabled?: boolean | null
          rot_percent?: number | null
          round_total?: boolean
          rut_enabled?: boolean | null
          rut_percent?: number | null
          scope?: string | null
          status?: string
          subcontractor_cost?: number | null
          template_id?: string | null
          total_excl_vat?: number | null
          total_incl_vat?: number | null
          uncertainties?: Json | null
          updated_at?: string | null
          user_id?: string | null
          valid_days?: number | null
          vat_percent?: number
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "project_estimates_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_estimates_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "estimate_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      project_files: {
        Row: {
          category: string | null
          created_at: string | null
          file_name: string
          file_size: number | null
          file_type: string | null
          id: string
          project_id: string
          storage_path: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string | null
          file_name: string
          file_size?: number | null
          file_type?: string | null
          id?: string
          project_id: string
          storage_path: string
          user_id: string
        }
        Update: {
          category?: string | null
          created_at?: string | null
          file_name?: string
          file_size?: number | null
          file_type?: string | null
          id?: string
          project_id?: string
          storage_path?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_files_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      project_plans: {
        Row: {
          created_at: string | null
          id: string
          notes: string | null
          original_transcript: string | null
          phases: NonNullable<Json>
          project_id: string
          start_date: string | null
          total_days: number | null
          total_weeks: number | null
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          notes?: string | null
          original_transcript?: string | null
          phases?: NonNullable<Json>
          project_id: string
          start_date?: string | null
          total_days?: number | null
          total_weeks?: number | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          notes?: string | null
          original_transcript?: string | null
          phases?: NonNullable<Json>
          project_id?: string
          start_date?: string | null
          total_days?: number | null
          total_weeks?: number | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "project_plans_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      project_pricing_settings: {
        Row: {
          created_at: string | null
          default_estimate_markup: number | null
          hourly_rate_carpenter: number | null
          hourly_rate_general: number | null
          hourly_rate_painter: number | null
          hourly_rate_tiler: number | null
          id: string
          material_markup_percent: number | null
          project_id: string
          updated_at: string | null
          vat_percent: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          default_estimate_markup?: number | null
          hourly_rate_carpenter?: number | null
          hourly_rate_general?: number | null
          hourly_rate_painter?: number | null
          hourly_rate_tiler?: number | null
          id?: string
          material_markup_percent?: number | null
          project_id: string
          updated_at?: string | null
          vat_percent?: number | null
        }
        Update: {
          created_at?: string | null
          default_estimate_markup?: number | null
          hourly_rate_carpenter?: number | null
          hourly_rate_general?: number | null
          hourly_rate_painter?: number | null
          hourly_rate_tiler?: number | null
          id?: string
          material_markup_percent?: number | null
          project_id?: string
          updated_at?: string | null
          vat_percent?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "project_pricing_settings_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: true
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      project_share_links: {
        Row: {
          created_at: string | null
          expires_at: string | null
          id: string
          project_id: string
          token: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          expires_at?: string | null
          id?: string
          project_id: string
          token?: string
        }
        Update: {
          created_at?: string | null
          expires_at?: string | null
          id?: string
          project_id?: string
          token?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_share_links_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      project_work_orders: {
        Row: {
          assigned_to: string | null
          created_at: string | null
          customer_address: string | null
          customer_name: string | null
          customer_phone: string | null
          description: string | null
          due_date: string | null
          estimate_id: string | null
          id: string
          invoice_id: string | null
          order_number: string | null
          project_id: string
          status: string | null
          title: string
          updated_at: string | null
          user_id: string
          work_order_type: string
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          created_at?: string | null
          customer_address?: string | null
          customer_name?: string | null
          customer_phone?: string | null
          description?: string | null
          due_date?: string | null
          estimate_id?: string | null
          id?: string
          invoice_id?: string | null
          order_number?: string | null
          project_id: string
          status?: string | null
          title: string
          updated_at?: string | null
          user_id: string
          work_order_type?: string
        }
        Update: {
          assigned_to?: string | null
          created_at?: string | null
          customer_address?: string | null
          customer_name?: string | null
          customer_phone?: string | null
          description?: string | null
          due_date?: string | null
          estimate_id?: string | null
          id?: string
          invoice_id?: string | null
          order_number?: string | null
          project_id?: string
          status?: string | null
          title?: string
          updated_at?: string | null
          user_id?: string
          work_order_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_work_orders_estimate_id_fkey"
            columns: ["estimate_id"]
            isOneToOne: false
            referencedRelation: "project_estimates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_work_orders_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      projects: {
        Row: {
          address: string | null
          budget: number | null
          city: string | null
          client_name: string | null
          created_at: string | null
          end_date: string | null
          estimate_id: string | null
          id: string
          latitude: number | null
          longitude: number | null
          name: string
          postal_code: string | null
          start_date: string | null
          status: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          budget?: number | null
          city?: string | null
          client_name?: string | null
          created_at?: string | null
          end_date?: string | null
          estimate_id?: string | null
          id?: string
          latitude?: number | null
          longitude?: number | null
          name: string
          postal_code?: string | null
          start_date?: string | null
          status?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          address?: string | null
          budget?: number | null
          city?: string | null
          client_name?: string | null
          created_at?: string | null
          end_date?: string | null
          estimate_id?: string | null
          id?: string
          latitude?: number | null
          longitude?: number | null
          name?: string
          postal_code?: string | null
          start_date?: string | null
          status?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "projects_estimate_id_fkey"
            columns: ["estimate_id"]
            isOneToOne: false
            referencedRelation: "project_estimates"
            referencedColumns: ["id"]
          },
        ]
      }
      receipts: {
        Row: {
          ai_extracted: boolean | null
          category: string | null
          created_at: string
          id: string
          image_storage_path: string | null
          items: Json | null
          org_number: string | null
          original_file_name: string | null
          payment_method: string | null
          project_id: string | null
          receipt_date: string | null
          receipt_number: string | null
          status: string
          store_name: string | null
          total_ex_vat: number | null
          total_inc_vat: number | null
          total_vat: number | null
          updated_at: string
          user_id: string
          vat_breakdown: Json | null
        }
        ComputedFields: never
        Insert: {
          ai_extracted?: boolean | null
          category?: string | null
          created_at?: string
          id?: string
          image_storage_path?: string | null
          items?: Json | null
          org_number?: string | null
          original_file_name?: string | null
          payment_method?: string | null
          project_id?: string | null
          receipt_date?: string | null
          receipt_number?: string | null
          status?: string
          store_name?: string | null
          total_ex_vat?: number | null
          total_inc_vat?: number | null
          total_vat?: number | null
          updated_at?: string
          user_id: string
          vat_breakdown?: Json | null
        }
        Update: {
          ai_extracted?: boolean | null
          category?: string | null
          created_at?: string
          id?: string
          image_storage_path?: string | null
          items?: Json | null
          org_number?: string | null
          original_file_name?: string | null
          payment_method?: string | null
          project_id?: string | null
          receipt_date?: string | null
          receipt_number?: string | null
          status?: string
          store_name?: string | null
          total_ex_vat?: number | null
          total_inc_vat?: number | null
          total_vat?: number | null
          updated_at?: string
          user_id?: string
          vat_breakdown?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "receipts_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      report_pdfs: {
        Row: {
          created_at: string | null
          daily_report_id: string
          file_name: string
          file_size: number | null
          id: string
          storage_path: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          daily_report_id: string
          file_name: string
          file_size?: number | null
          id?: string
          storage_path: string
        }
        Update: {
          created_at?: string | null
          daily_report_id?: string
          file_name?: string
          file_size?: number | null
          id?: string
          storage_path?: string
        }
        Relationships: [
          {
            foreignKeyName: "report_pdfs_daily_report_id_fkey"
            columns: ["daily_report_id"]
            isOneToOne: false
            referencedRelation: "daily_reports"
            referencedColumns: ["id"]
          },
        ]
      }
      salary_types: {
        Row: {
          abbreviation: string
          created_at: string | null
          fortnox_salary_type: string | null
          fortnox_wage_code: string | null
          id: string
          is_active: boolean | null
          markup_percent: number | null
          name: string
          sort_order: number | null
          time_type: string | null
          updated_at: string | null
          user_id: string
          visma_salary_type: string | null
          visma_wage_code: string | null
        }
        ComputedFields: never
        Insert: {
          abbreviation: string
          created_at?: string | null
          fortnox_salary_type?: string | null
          fortnox_wage_code?: string | null
          id?: string
          is_active?: boolean | null
          markup_percent?: number | null
          name: string
          sort_order?: number | null
          time_type?: string | null
          updated_at?: string | null
          user_id: string
          visma_salary_type?: string | null
          visma_wage_code?: string | null
        }
        Update: {
          abbreviation?: string
          created_at?: string | null
          fortnox_salary_type?: string | null
          fortnox_wage_code?: string | null
          id?: string
          is_active?: boolean | null
          markup_percent?: number | null
          name?: string
          sort_order?: number | null
          time_type?: string | null
          updated_at?: string | null
          user_id?: string
          visma_salary_type?: string | null
          visma_wage_code?: string | null
        }
        Relationships: []
      }
      share_links: {
        Row: {
          created_at: string | null
          daily_report_id: string
          expires_at: string | null
          id: string
          pdf_id: string | null
          token: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          daily_report_id: string
          expires_at?: string | null
          id?: string
          pdf_id?: string | null
          token?: string
        }
        Update: {
          created_at?: string | null
          daily_report_id?: string
          expires_at?: string | null
          id?: string
          pdf_id?: string | null
          token?: string
        }
        Relationships: [
          {
            foreignKeyName: "share_links_daily_report_id_fkey"
            columns: ["daily_report_id"]
            isOneToOne: false
            referencedRelation: "daily_reports"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "share_links_pdf_id_fkey"
            columns: ["pdf_id"]
            isOneToOne: false
            referencedRelation: "report_pdfs"
            referencedColumns: ["id"]
          },
        ]
      }
      time_entries: {
        Row: {
          attested_at: string | null
          attested_by: string | null
          billing_type_id: string | null
          created_at: string | null
          date: string
          description: string | null
          employer_id: string
          export_id: string | null
          hours: number
          id: string
          project_id: string
          salary_type_id: string | null
          status: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attested_at?: string | null
          attested_by?: string | null
          billing_type_id?: string | null
          created_at?: string | null
          date?: string
          description?: string | null
          employer_id: string
          export_id?: string | null
          hours?: number
          id?: string
          project_id: string
          salary_type_id?: string | null
          status?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          attested_at?: string | null
          attested_by?: string | null
          billing_type_id?: string | null
          created_at?: string | null
          date?: string
          description?: string | null
          employer_id?: string
          export_id?: string | null
          hours?: number
          id?: string
          project_id?: string
          salary_type_id?: string | null
          status?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "time_entries_billing_type_id_fkey"
            columns: ["billing_type_id"]
            isOneToOne: false
            referencedRelation: "billing_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "time_entries_export_id_fkey"
            columns: ["export_id"]
            isOneToOne: false
            referencedRelation: "payroll_exports"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "time_entries_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "time_entries_salary_type_id_fkey"
            columns: ["salary_type_id"]
            isOneToOne: false
            referencedRelation: "salary_types"
            referencedColumns: ["id"]
          },
        ]
      }
      training_bookings: {
        Row: {
          created_at: string
          email: string
          id: string
          name: string
          phone: string
          preferred_date: string
          preferred_time: string
          training_duration: string
          webhook_response: string | null
          webhook_status: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          name: string
          phone: string
          preferred_date: string
          preferred_time: string
          training_duration: string
          webhook_response?: string | null
          webhook_status?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          name?: string
          phone?: string
          preferred_date?: string
          preferred_time?: string
          training_duration?: string
          webhook_response?: string | null
          webhook_status?: string | null
        }
        Relationships: []
      }
      user_permissions: {
        Row: {
          created_at: string | null
          email: string | null
          id: string
          modules: string[] | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          email?: string | null
          id?: string
          modules?: string[] | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          email?: string | null
          id?: string
          modules?: string[] | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_pricing_settings: {
        Row: {
          created_at: string | null
          default_estimate_markup: number | null
          hourly_rate_carpenter: number | null
          hourly_rate_general: number | null
          hourly_rate_painter: number | null
          hourly_rate_tiler: number | null
          id: string
          material_markup_percent: number | null
          updated_at: string | null
          user_id: string
          vat_percent: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          default_estimate_markup?: number | null
          hourly_rate_carpenter?: number | null
          hourly_rate_general?: number | null
          hourly_rate_painter?: number | null
          hourly_rate_tiler?: number | null
          id?: string
          material_markup_percent?: number | null
          updated_at?: string | null
          user_id: string
          vat_percent?: number | null
        }
        Update: {
          created_at?: string | null
          default_estimate_markup?: number | null
          hourly_rate_carpenter?: number | null
          hourly_rate_general?: number | null
          hourly_rate_painter?: number | null
          hourly_rate_tiler?: number | null
          id?: string
          material_markup_percent?: number | null
          updated_at?: string | null
          user_id?: string
          vat_percent?: number | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          name: string | null
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          name?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          name?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      vendor_invoices: {
        Row: {
          ai_extracted: boolean | null
          created_at: string
          due_date: string | null
          id: string
          invoice_date: string | null
          invoice_number: string | null
          original_file_name: string | null
          pdf_storage_path: string | null
          project_id: string | null
          rows: NonNullable<Json>
          status: string
          supplier_name: string
          total_ex_vat: number
          total_inc_vat: number
          updated_at: string
          user_id: string
          vat_amount: number
        }
        ComputedFields: never
        Insert: {
          ai_extracted?: boolean | null
          created_at?: string
          due_date?: string | null
          id?: string
          invoice_date?: string | null
          invoice_number?: string | null
          original_file_name?: string | null
          pdf_storage_path?: string | null
          project_id?: string | null
          rows?: NonNullable<Json>
          status?: string
          supplier_name: string
          total_ex_vat?: number
          total_inc_vat?: number
          updated_at?: string
          user_id: string
          vat_amount?: number
        }
        Update: {
          ai_extracted?: boolean | null
          created_at?: string
          due_date?: string | null
          id?: string
          invoice_date?: string | null
          invoice_number?: string | null
          original_file_name?: string | null
          pdf_storage_path?: string | null
          project_id?: string | null
          rows?: NonNullable<Json>
          status?: string
          supplier_name?: string
          total_ex_vat?: number
          total_inc_vat?: number
          updated_at?: string
          user_id?: string
          vat_amount?: number
        }
        Relationships: [
          {
            foreignKeyName: "vendor_invoices_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      work_order_materials: {
        Row: {
          article_name: string
          category: string | null
          created_at: string
          id: string
          is_billable: boolean
          quantity: number
          sort_order: number
          unit: string
          unit_price: number
          user_id: string
          work_order_id: string
        }
        ComputedFields: never
        Insert: {
          article_name: string
          category?: string | null
          created_at?: string
          id?: string
          is_billable?: boolean
          quantity?: number
          sort_order?: number
          unit?: string
          unit_price?: number
          user_id: string
          work_order_id: string
        }
        Update: {
          article_name?: string
          category?: string | null
          created_at?: string
          id?: string
          is_billable?: boolean
          quantity?: number
          sort_order?: number
          unit?: string
          unit_price?: number
          user_id?: string
          work_order_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "work_order_materials_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "project_work_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      work_order_notes: {
        Row: {
          content: string
          created_at: string
          id: string
          user_id: string
          work_order_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          user_id: string
          work_order_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          user_id?: string
          work_order_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "work_order_notes_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "project_work_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      work_order_time_entries: {
        Row: {
          billing_type: string
          created_at: string
          date: string
          description: string | null
          hours: number
          id: string
          is_billable: boolean
          user_id: string
          work_order_id: string
        }
        ComputedFields: never
        Insert: {
          billing_type?: string
          created_at?: string
          date?: string
          description?: string | null
          hours?: number
          id?: string
          is_billable?: boolean
          user_id: string
          work_order_id: string
        }
        Update: {
          billing_type?: string
          created_at?: string
          date?: string
          description?: string | null
          hours?: number
          id?: string
          is_billable?: boolean
          user_id?: string
          work_order_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "work_order_time_entries_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "project_work_orders"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      user_permissions_with_email: {
        Row: {
          created_at: string | null
          email: string | null
          full_name: string | null
          id: string | null
          modules: string[] | null
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      get_employer_id: { Args: { employee_user_id: string }; Returns: string }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      owns_project: { Args: { _project_id: string }; Returns: boolean }
      validate_attendance_token: {
        Args: { _project_id: string; _token: string }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "user" | "founder"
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
    Enums: {
      app_role: ["admin", "user", "founder"],
    },
  },
} as const
