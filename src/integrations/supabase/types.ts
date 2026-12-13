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
      ab_assignments: {
        Row: {
          created_at: string
          experiment_id: string
          id: string
          session_id: string
          user_id: string | null
          variant_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          experiment_id: string
          id?: string
          session_id: string
          user_id?: string | null
          variant_id: string
        }
        Update: {
          created_at?: string
          experiment_id?: string
          id?: string
          session_id?: string
          user_id?: string | null
          variant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ab_assignments_experiment_id_fkey"
            columns: ["experiment_id"]
            isOneToOne: false
            referencedRelation: "ab_experiments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ab_assignments_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "ab_variants"
            referencedColumns: ["id"]
          },
        ]
      }
      ab_events: {
        Row: {
          created_at: string
          event_type: string
          experiment_id: string
          id: string
          meta: Json | null
          session_id: string
          user_id: string | null
          value: number | null
          variant_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_type: string
          experiment_id: string
          id?: string
          meta?: Json | null
          session_id: string
          user_id?: string | null
          value?: number | null
          variant_id: string
        }
        Update: {
          created_at?: string
          event_type?: string
          experiment_id?: string
          id?: string
          meta?: Json | null
          session_id?: string
          user_id?: string | null
          value?: number | null
          variant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ab_events_experiment_id_fkey"
            columns: ["experiment_id"]
            isOneToOne: false
            referencedRelation: "ab_experiments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ab_events_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "ab_variants"
            referencedColumns: ["id"]
          },
        ]
      }
      ab_experiments: {
        Row: {
          brand_id: string | null
          created_at: string
          created_by: string | null
          description: string | null
          ended_at: string | null
          hypothesis: string | null
          id: string
          name: string
          primary_metric: string | null
          started_at: string | null
          status: string
          target: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          brand_id?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          ended_at?: string | null
          hypothesis?: string | null
          id?: string
          name: string
          primary_metric?: string | null
          started_at?: string | null
          status?: string
          target?: string
          updated_at?: string
        }
        Update: {
          brand_id?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          ended_at?: string | null
          hypothesis?: string | null
          id?: string
          name?: string
          primary_metric?: string | null
          started_at?: string | null
          status?: string
          target?: string
          updated_at?: string
        }
        Relationships: []
      }
      ab_variants: {
        Row: {
          created_at: string
          experiment_id: string
          id: string
          is_control: boolean | null
          name: string
          palette: NonNullable<Json>
          weight: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          experiment_id: string
          id?: string
          is_control?: boolean | null
          name: string
          palette: NonNullable<Json>
          weight?: number | null
        }
        Update: {
          created_at?: string
          experiment_id?: string
          id?: string
          is_control?: boolean | null
          name?: string
          palette?: NonNullable<Json>
          weight?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "ab_variants_experiment_id_fkey"
            columns: ["experiment_id"]
            isOneToOne: false
            referencedRelation: "ab_experiments"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_audit_log: {
        Row: {
          action: string
          actor_user_id: string | null
          created_at: string
          id: string
          meta: Json | null
          target_id: string | null
          target_type: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_user_id?: string | null
          created_at?: string
          id?: string
          meta?: Json | null
          target_id?: string | null
          target_type?: string | null
        }
        Update: {
          action?: string
          actor_user_id?: string | null
          created_at?: string
          id?: string
          meta?: Json | null
          target_id?: string | null
          target_type?: string | null
        }
        Relationships: []
      }
      agent_messages: {
        Row: {
          client_message_id: string | null
          created_at: string
          id: string
          owner_id: string
          parts: NonNullable<Json>
          role: string
          thread_id: string
        }
        ComputedFields: never
        Insert: {
          client_message_id?: string | null
          created_at?: string
          id?: string
          owner_id: string
          parts?: NonNullable<Json>
          role: string
          thread_id: string
        }
        Update: {
          client_message_id?: string | null
          created_at?: string
          id?: string
          owner_id?: string
          parts?: NonNullable<Json>
          role?: string
          thread_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "agent_messages_thread_id_fkey"
            columns: ["thread_id"]
            isOneToOne: false
            referencedRelation: "agent_threads"
            referencedColumns: ["id"]
          },
        ]
      }
      agent_threads: {
        Row: {
          brief: NonNullable<Json>
          created_at: string
          deck_id: string | null
          id: string
          kind: string
          kit_id: string | null
          owner_id: string
          print_asset_id: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          brief?: NonNullable<Json>
          created_at?: string
          deck_id?: string | null
          id?: string
          kind?: string
          kit_id?: string | null
          owner_id: string
          print_asset_id?: string | null
          title?: string
          updated_at?: string
        }
        Update: {
          brief?: NonNullable<Json>
          created_at?: string
          deck_id?: string | null
          id?: string
          kind?: string
          kit_id?: string | null
          owner_id?: string
          print_asset_id?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "agent_threads_deck_id_fkey"
            columns: ["deck_id"]
            isOneToOne: false
            referencedRelation: "decks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agent_threads_kit_id_fkey"
            columns: ["kit_id"]
            isOneToOne: false
            referencedRelation: "campaign_kits"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agent_threads_print_asset_id_fkey"
            columns: ["print_asset_id"]
            isOneToOne: false
            referencedRelation: "print_assets"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_events: {
        Row: {
          brand_id: string | null
          cost_credits: number | null
          created_at: string
          error_message: string | null
          id: string
          latency_ms: number | null
          meta: Json | null
          model: string
          operation: string
          prompt_summary: string | null
          status: string
          surface: string | null
          tokens_in: number | null
          tokens_out: number | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          brand_id?: string | null
          cost_credits?: number | null
          created_at?: string
          error_message?: string | null
          id?: string
          latency_ms?: number | null
          meta?: Json | null
          model: string
          operation: string
          prompt_summary?: string | null
          status: string
          surface?: string | null
          tokens_in?: number | null
          tokens_out?: number | null
          user_id?: string | null
        }
        Update: {
          brand_id?: string | null
          cost_credits?: number | null
          created_at?: string
          error_message?: string | null
          id?: string
          latency_ms?: number | null
          meta?: Json | null
          model?: string
          operation?: string
          prompt_summary?: string | null
          status?: string
          surface?: string | null
          tokens_in?: number | null
          tokens_out?: number | null
          user_id?: string | null
        }
        Relationships: []
      }
      approval_assignees: {
        Row: {
          assigned_by: string
          assignee_id: string
          created_at: string
          decided_at: string | null
          decision: string
          decision_note: string | null
          id: string
          lane: string
          request_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assigned_by: string
          assignee_id: string
          created_at?: string
          decided_at?: string | null
          decision?: string
          decision_note?: string | null
          id?: string
          lane?: string
          request_id: string
          updated_at?: string
        }
        Update: {
          assigned_by?: string
          assignee_id?: string
          created_at?: string
          decided_at?: string | null
          decision?: string
          decision_note?: string | null
          id?: string
          lane?: string
          request_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "approval_assignees_request_id_fkey"
            columns: ["request_id"]
            isOneToOne: false
            referencedRelation: "approval_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      approval_comments: {
        Row: {
          author_id: string
          body: string
          created_at: string
          id: string
          request_id: string
          resolved: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author_id: string
          body: string
          created_at?: string
          id?: string
          request_id: string
          resolved?: boolean
          updated_at?: string
        }
        Update: {
          author_id?: string
          body?: string
          created_at?: string
          id?: string
          request_id?: string
          resolved?: boolean
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "approval_comments_request_id_fkey"
            columns: ["request_id"]
            isOneToOne: false
            referencedRelation: "approval_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      approval_events: {
        Row: {
          actor_id: string | null
          change_reasons: string[]
          created_at: string
          from_status: string | null
          id: string
          kind: string
          meta: NonNullable<Json>
          note: string | null
          request_id: string
          to_status: string | null
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          change_reasons?: string[]
          created_at?: string
          from_status?: string | null
          id?: string
          kind: string
          meta?: NonNullable<Json>
          note?: string | null
          request_id: string
          to_status?: string | null
        }
        Update: {
          actor_id?: string | null
          change_reasons?: string[]
          created_at?: string
          from_status?: string | null
          id?: string
          kind?: string
          meta?: NonNullable<Json>
          note?: string | null
          request_id?: string
          to_status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "approval_events_request_id_fkey"
            columns: ["request_id"]
            isOneToOne: false
            referencedRelation: "approval_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      approval_requests: {
        Row: {
          change_reasons: string[]
          checks: NonNullable<Json>
          created_at: string
          decided_at: string | null
          decided_by: string | null
          decision_note: string | null
          id: string
          priority: string
          requested_by: string
          status: string
          subject_id: string
          subject_path: string | null
          subject_type: string
          summary: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          change_reasons?: string[]
          checks?: NonNullable<Json>
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          decision_note?: string | null
          id?: string
          priority?: string
          requested_by: string
          status?: string
          subject_id: string
          subject_path?: string | null
          subject_type: string
          summary?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          change_reasons?: string[]
          checks?: NonNullable<Json>
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          decision_note?: string | null
          id?: string
          priority?: string
          requested_by?: string
          status?: string
          subject_id?: string
          subject_path?: string | null
          subject_type?: string
          summary?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      approved_figures: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          claim: string
          created_at: string
          created_by: string | null
          division_id: string | null
          figure: string
          id: string
          note: string | null
          source_file: string | null
          source_title: string | null
          source_url: string | null
          status: string
          updated_at: string
          valid_until: string | null
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          claim: string
          created_at?: string
          created_by?: string | null
          division_id?: string | null
          figure: string
          id?: string
          note?: string | null
          source_file?: string | null
          source_title?: string | null
          source_url?: string | null
          status?: string
          updated_at?: string
          valid_until?: string | null
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          claim?: string
          created_at?: string
          created_by?: string | null
          division_id?: string | null
          figure?: string
          id?: string
          note?: string | null
          source_file?: string | null
          source_title?: string | null
          source_url?: string | null
          status?: string
          updated_at?: string
          valid_until?: string | null
        }
        Relationships: []
      }
      approved_print_suggestions: {
        Row: {
          asset_id: string
          created_at: string
          id: string
          note: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          suggested_by: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          asset_id: string
          created_at?: string
          id?: string
          note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          suggested_by: string
          updated_at?: string
        }
        Update: {
          asset_id?: string
          created_at?: string
          id?: string
          note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          suggested_by?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "approved_print_suggestions_asset_id_fkey"
            columns: ["asset_id"]
            isOneToOne: false
            referencedRelation: "print_assets"
            referencedColumns: ["id"]
          },
        ]
      }
      approved_print_variants: {
        Row: {
          content: NonNullable<Json>
          context: NonNullable<Json>
          created_at: string
          description: string | null
          division_id: string | null
          download_count: number
          duplicate_count: number
          id: string
          order_index: number
          published_at: string | null
          published_by: string | null
          source_asset_id: string | null
          status: string
          template_kind: string
          thumbnail_url: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content?: NonNullable<Json>
          context?: NonNullable<Json>
          created_at?: string
          description?: string | null
          division_id?: string | null
          download_count?: number
          duplicate_count?: number
          id?: string
          order_index?: number
          published_at?: string | null
          published_by?: string | null
          source_asset_id?: string | null
          status?: string
          template_kind: string
          thumbnail_url?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          content?: NonNullable<Json>
          context?: NonNullable<Json>
          created_at?: string
          description?: string | null
          division_id?: string | null
          download_count?: number
          duplicate_count?: number
          id?: string
          order_index?: number
          published_at?: string | null
          published_by?: string | null
          source_asset_id?: string | null
          status?: string
          template_kind?: string
          thumbnail_url?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "approved_print_variants_division_id_fkey"
            columns: ["division_id"]
            isOneToOne: false
            referencedRelation: "brand_modes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "approved_print_variants_source_asset_id_fkey"
            columns: ["source_asset_id"]
            isOneToOne: false
            referencedRelation: "print_assets"
            referencedColumns: ["id"]
          },
        ]
      }
      booth_3d_checks: {
        Row: {
          booth_id: string
          checked_at: string
          checked_by: string
          id: string
          note: string | null
          revision: string
          snapshot_path: string | null
        }
        ComputedFields: never
        Insert: {
          booth_id: string
          checked_at?: string
          checked_by?: string
          id?: string
          note?: string | null
          revision: string
          snapshot_path?: string | null
        }
        Update: {
          booth_id?: string
          checked_at?: string
          checked_by?: string
          id?: string
          note?: string | null
          revision?: string
          snapshot_path?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "booth_3d_checks_booth_id_fkey"
            columns: ["booth_id"]
            isOneToOne: false
            referencedRelation: "event_booths"
            referencedColumns: ["id"]
          },
        ]
      }
      booth_art: {
        Row: {
          booth_id: string
          face: string
          path: string
          revision: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          booth_id: string
          face: string
          path: string
          revision?: string
          updated_by?: string | null
        }
        Update: {
          booth_id?: string
          face?: string
          path?: string
          revision?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "booth_art_booth_id_fkey"
            columns: ["booth_id"]
            isOneToOne: false
            referencedRelation: "event_booths"
            referencedColumns: ["id"]
          },
        ]
      }
      booth_template_versions: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          note: string | null
          revision: number
          snapshot: NonNullable<Json>
          template_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          note?: string | null
          revision: number
          snapshot: NonNullable<Json>
          template_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          note?: string | null
          revision?: number
          snapshot?: NonNullable<Json>
          template_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "booth_template_versions_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "booth_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      booth_templates: {
        Row: {
          bleed_mm: number
          created_at: string
          created_by: string | null
          id: string
          is_active: boolean
          master_content_type: string | null
          master_path: string | null
          overlay: NonNullable<Json>
          proof_path: string | null
          revision: number
          shell_id: string
          slug: string
          sort_order: number
          source_file: string | null
          style: string
          trim_h: number
          trim_preset_id: string | null
          trim_w: number
          updated_at: string
          vendor: string
          venue: string
        }
        ComputedFields: never
        Insert: {
          bleed_mm?: number
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          master_content_type?: string | null
          master_path?: string | null
          overlay?: NonNullable<Json>
          proof_path?: string | null
          revision?: number
          shell_id?: string
          slug: string
          sort_order?: number
          source_file?: string | null
          style?: string
          trim_h?: number
          trim_preset_id?: string | null
          trim_w?: number
          updated_at?: string
          vendor: string
          venue?: string
        }
        Update: {
          bleed_mm?: number
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          master_content_type?: string | null
          master_path?: string | null
          overlay?: NonNullable<Json>
          proof_path?: string | null
          revision?: number
          shell_id?: string
          slug?: string
          sort_order?: number
          source_file?: string | null
          style?: string
          trim_h?: number
          trim_preset_id?: string | null
          trim_w?: number
          updated_at?: string
          vendor?: string
          venue?: string
        }
        Relationships: []
      }
      brand_asset_chunks: {
        Row: {
          asset_id: string
          chunk_index: number
          content: string
          created_at: string
          division_id: string | null
          embedding: string | null
          id: string
          metadata: NonNullable<Json>
          source_type: string
          tags: string[]
          token_count: number | null
        }
        ComputedFields: never
        Insert: {
          asset_id: string
          chunk_index: number
          content: string
          created_at?: string
          division_id?: string | null
          embedding?: string | null
          id?: string
          metadata?: NonNullable<Json>
          source_type?: string
          tags?: string[]
          token_count?: number | null
        }
        Update: {
          asset_id?: string
          chunk_index?: number
          content?: string
          created_at?: string
          division_id?: string | null
          embedding?: string | null
          id?: string
          metadata?: NonNullable<Json>
          source_type?: string
          tags?: string[]
          token_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "brand_asset_chunks_asset_id_fkey"
            columns: ["asset_id"]
            isOneToOne: false
            referencedRelation: "brand_assets"
            referencedColumns: ["id"]
          },
        ]
      }
      brand_assets: {
        Row: {
          created_at: string
          created_by: string | null
          description: string | null
          division_id: string | null
          entity_id: string | null
          entity_type: string | null
          extracted_text: string | null
          id: string
          kind: string
          metadata: NonNullable<Json>
          source_filename: string | null
          source_type: string
          storage_path: string | null
          tags: string[]
          title: string
          updated_at: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          division_id?: string | null
          entity_id?: string | null
          entity_type?: string | null
          extracted_text?: string | null
          id?: string
          kind?: string
          metadata?: NonNullable<Json>
          source_filename?: string | null
          source_type?: string
          storage_path?: string | null
          tags?: string[]
          title: string
          updated_at?: string
          url?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          division_id?: string | null
          entity_id?: string | null
          entity_type?: string | null
          extracted_text?: string | null
          id?: string
          kind?: string
          metadata?: NonNullable<Json>
          source_filename?: string | null
          source_type?: string
          storage_path?: string | null
          tags?: string[]
          title?: string
          updated_at?: string
          url?: string | null
        }
        Relationships: []
      }
      brand_guide_edits: {
        Row: {
          created_at: string
          division_id: string
          id: string
          patch: NonNullable<Json>
          slug: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          division_id: string
          id?: string
          patch?: NonNullable<Json>
          slug: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          division_id?: string
          id?: string
          patch?: NonNullable<Json>
          slug?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      brand_intelligence: {
        Row: {
          brand_summary: string | null
          brand_voice_profile: Json | null
          competitive_advantages: Json | null
          competitive_landscape: Json | null
          created_at: string
          cultural_insights: Json | null
          entity_id: string
          entity_type: string
          growth_recommendations: Json | null
          id: string
          knowledge_entries: Json | null
          market_position: string | null
          organization_id: string | null
          target_audience: Json | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          brand_summary?: string | null
          brand_voice_profile?: Json | null
          competitive_advantages?: Json | null
          competitive_landscape?: Json | null
          created_at?: string
          cultural_insights?: Json | null
          entity_id: string
          entity_type: string
          growth_recommendations?: Json | null
          id?: string
          knowledge_entries?: Json | null
          market_position?: string | null
          organization_id?: string | null
          target_audience?: Json | null
          updated_at?: string
        }
        Update: {
          brand_summary?: string | null
          brand_voice_profile?: Json | null
          competitive_advantages?: Json | null
          competitive_landscape?: Json | null
          created_at?: string
          cultural_insights?: Json | null
          entity_id?: string
          entity_type?: string
          growth_recommendations?: Json | null
          id?: string
          knowledge_entries?: Json | null
          market_position?: string | null
          organization_id?: string | null
          target_audience?: Json | null
          updated_at?: string
        }
        Relationships: []
      }
      brand_modes: {
        Row: {
          created_at: string
          description: string | null
          id: string
          name: string
          tokens: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id: string
          name: string
          tokens?: NonNullable<Json>
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          tokens?: NonNullable<Json>
        }
        Relationships: []
      }
      briefs: {
        Row: {
          audience: string | null
          brand_mode_id: string | null
          created_at: string
          deadline: string | null
          divisions: string[] | null
          id: string
          industry: string | null
          inputs: NonNullable<Json>
          known_facts: string | null
          length_target: number | null
          meeting_objective: string | null
          opportunity_type: string | null
          owner_id: string
          prospect: string | null
          risk_level: string | null
          sales_stage: string | null
          sub_company: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          audience?: string | null
          brand_mode_id?: string | null
          created_at?: string
          deadline?: string | null
          divisions?: string[] | null
          id?: string
          industry?: string | null
          inputs?: NonNullable<Json>
          known_facts?: string | null
          length_target?: number | null
          meeting_objective?: string | null
          opportunity_type?: string | null
          owner_id: string
          prospect?: string | null
          risk_level?: string | null
          sales_stage?: string | null
          sub_company?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          audience?: string | null
          brand_mode_id?: string | null
          created_at?: string
          deadline?: string | null
          divisions?: string[] | null
          id?: string
          industry?: string | null
          inputs?: NonNullable<Json>
          known_facts?: string | null
          length_target?: number | null
          meeting_objective?: string | null
          opportunity_type?: string | null
          owner_id?: string
          prospect?: string | null
          risk_level?: string | null
          sales_stage?: string | null
          sub_company?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "briefs_brand_mode_id_fkey"
            columns: ["brand_mode_id"]
            isOneToOne: false
            referencedRelation: "brand_modes"
            referencedColumns: ["id"]
          },
        ]
      }
      campaign_kits: {
        Row: {
          attach_event: boolean
          brand_id: string
          copy: NonNullable<Json>
          created_at: string
          event_facts: NonNullable<Json>
          format_ids: string[]
          id: string
          mode: string
          name: string
          next_design: boolean
          next_track_id: string
          profile_id: string
          surface: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attach_event?: boolean
          brand_id?: string
          copy?: NonNullable<Json>
          created_at?: string
          event_facts?: NonNullable<Json>
          format_ids?: string[]
          id?: string
          mode?: string
          name: string
          next_design?: boolean
          next_track_id?: string
          profile_id?: string
          surface: string
          updated_at?: string
          user_id: string
        }
        Update: {
          attach_event?: boolean
          brand_id?: string
          copy?: NonNullable<Json>
          created_at?: string
          event_facts?: NonNullable<Json>
          format_ids?: string[]
          id?: string
          mode?: string
          name?: string
          next_design?: boolean
          next_track_id?: string
          profile_id?: string
          surface?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      canva_asset_sync: {
        Row: {
          bytes: number | null
          canva_updated_at: string | null
          checked_at: string
          design_id: string
          format: string
          last_error: string | null
          page_paths: string[] | null
          source_updated_at: string | null
          storage_path: string | null
          synced_at: string | null
        }
        ComputedFields: never
        Insert: {
          bytes?: number | null
          canva_updated_at?: string | null
          checked_at?: string
          design_id: string
          format?: string
          last_error?: string | null
          page_paths?: string[] | null
          source_updated_at?: string | null
          storage_path?: string | null
          synced_at?: string | null
        }
        Update: {
          bytes?: number | null
          canva_updated_at?: string | null
          checked_at?: string
          design_id?: string
          format?: string
          last_error?: string | null
          page_paths?: string[] | null
          source_updated_at?: string | null
          storage_path?: string | null
          synced_at?: string | null
        }
        Relationships: []
      }
      canva_check_gate: {
        Row: {
          id: number
          locked_at: string
        }
        ComputedFields: never
        Insert: {
          id?: number
          locked_at?: string
        }
        Update: {
          id?: number
          locked_at?: string
        }
        Relationships: []
      }
      canva_oauth_states: {
        Row: {
          created_at: string
          return_to: string | null
          state: string
          user_id: string
          verifier: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          return_to?: string | null
          state: string
          user_id: string
          verifier: string
        }
        Update: {
          created_at?: string
          return_to?: string | null
          state?: string
          user_id?: string
          verifier?: string
        }
        Relationships: []
      }
      canva_shared_connection: {
        Row: {
          access_token: string
          connected_by: string | null
          expires_at: string
          id: number
          refresh_token: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          access_token: string
          connected_by?: string | null
          expires_at: string
          id?: number
          refresh_token: string
          updated_at?: string
        }
        Update: {
          access_token?: string
          connected_by?: string | null
          expires_at?: string
          id?: number
          refresh_token?: string
          updated_at?: string
        }
        Relationships: []
      }
      canva_sync_runs: {
        Row: {
          checked: number
          failed: number
          finished_at: string | null
          id: string
          problems: NonNullable<Json>
          remaining: number
          started_at: string
          stopped_reason: string | null
          synced: number
          trigger: string
        }
        ComputedFields: never
        Insert: {
          checked?: number
          failed?: number
          finished_at?: string | null
          id?: string
          problems?: NonNullable<Json>
          remaining?: number
          started_at?: string
          stopped_reason?: string | null
          synced?: number
          trigger: string
        }
        Update: {
          checked?: number
          failed?: number
          finished_at?: string | null
          id?: string
          problems?: NonNullable<Json>
          remaining?: number
          started_at?: string
          stopped_reason?: string | null
          synced?: number
          trigger?: string
        }
        Relationships: []
      }
      client_logos: {
        Row: {
          client_name: string
          created_at: string
          created_by: string | null
          dark_path: string | null
          division_id: string | null
          file_size: number | null
          id: string
          industry: string | null
          is_active: boolean
          last_web_checked_at: string | null
          last_web_logo_url: string | null
          light_path: string | null
          mime_type: string | null
          mono_path: string | null
          notes: string | null
          primary_path: string
          slug: string
          source: string | null
          source_filename: string | null
          tags: string[]
          updated_at: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          client_name: string
          created_at?: string
          created_by?: string | null
          dark_path?: string | null
          division_id?: string | null
          file_size?: number | null
          id?: string
          industry?: string | null
          is_active?: boolean
          last_web_checked_at?: string | null
          last_web_logo_url?: string | null
          light_path?: string | null
          mime_type?: string | null
          mono_path?: string | null
          notes?: string | null
          primary_path: string
          slug: string
          source?: string | null
          source_filename?: string | null
          tags?: string[]
          updated_at?: string
          website?: string | null
        }
        Update: {
          client_name?: string
          created_at?: string
          created_by?: string | null
          dark_path?: string | null
          division_id?: string | null
          file_size?: number | null
          id?: string
          industry?: string | null
          is_active?: boolean
          last_web_checked_at?: string | null
          last_web_logo_url?: string | null
          light_path?: string | null
          mime_type?: string | null
          mono_path?: string | null
          notes?: string | null
          primary_path?: string
          slug?: string
          source?: string | null
          source_filename?: string | null
          tags?: string[]
          updated_at?: string
          website?: string | null
        }
        Relationships: []
      }
      custom_modules: {
        Row: {
          base_variant_id: string
          brand_mode: string | null
          canvas_blocks: NonNullable<Json>
          content: NonNullable<Json>
          created_at: string
          created_by: string
          description: string
          family_id: string
          id: string
          module_key: string
          name: string
          notes: string | null
          review_notes: string | null
          review_status: string
          reviewed_at: string | null
          reviewer_id: string | null
          section_id: string | null
          status: string
          submitted_at: string | null
          tags: string[]
          thumbnail_url: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          base_variant_id: string
          brand_mode?: string | null
          canvas_blocks?: NonNullable<Json>
          content?: NonNullable<Json>
          created_at?: string
          created_by?: string
          description?: string
          family_id?: string
          id?: string
          module_key: string
          name: string
          notes?: string | null
          review_notes?: string | null
          review_status?: string
          reviewed_at?: string | null
          reviewer_id?: string | null
          section_id?: string | null
          status?: string
          submitted_at?: string | null
          tags?: string[]
          thumbnail_url?: string | null
          updated_at?: string
        }
        Update: {
          base_variant_id?: string
          brand_mode?: string | null
          canvas_blocks?: NonNullable<Json>
          content?: NonNullable<Json>
          created_at?: string
          created_by?: string
          description?: string
          family_id?: string
          id?: string
          module_key?: string
          name?: string
          notes?: string | null
          review_notes?: string | null
          review_status?: string
          reviewed_at?: string | null
          reviewer_id?: string | null
          section_id?: string | null
          status?: string
          submitted_at?: string | null
          tags?: string[]
          thumbnail_url?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      custom_templates: {
        Row: {
          base_skin_code: string | null
          best_fit: string
          code: string
          created_at: string
          created_by: string | null
          density: string
          description: string
          id: string
          imagery: string
          mode: string
          name: string
          notes: string
          palette: string[]
          reference: string
          sales_approved: boolean
          spec: string
          status: string
          surface_note: string
          typography: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          base_skin_code?: string | null
          best_fit?: string
          code: string
          created_at?: string
          created_by?: string | null
          density?: string
          description?: string
          id?: string
          imagery?: string
          mode?: string
          name: string
          notes?: string
          palette: string[]
          reference?: string
          sales_approved?: boolean
          spec?: string
          status?: string
          surface_note?: string
          typography?: string
          updated_at?: string
        }
        Update: {
          base_skin_code?: string | null
          best_fit?: string
          code?: string
          created_at?: string
          created_by?: string | null
          density?: string
          description?: string
          id?: string
          imagery?: string
          mode?: string
          name?: string
          notes?: string
          palette?: string[]
          reference?: string
          sales_approved?: boolean
          spec?: string
          status?: string
          surface_note?: string
          typography?: string
          updated_at?: string
        }
        Relationships: []
      }
      deck_comments: {
        Row: {
          author_id: string
          body: string
          created_at: string
          deck_id: string
          id: string
          parent_id: string | null
          resolved: boolean
          slide_index: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author_id: string
          body: string
          created_at?: string
          deck_id: string
          id?: string
          parent_id?: string | null
          resolved?: boolean
          slide_index?: number | null
          updated_at?: string
        }
        Update: {
          author_id?: string
          body?: string
          created_at?: string
          deck_id?: string
          id?: string
          parent_id?: string | null
          resolved?: boolean
          slide_index?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "deck_comments_deck_id_fkey"
            columns: ["deck_id"]
            isOneToOne: false
            referencedRelation: "decks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deck_comments_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "deck_comments"
            referencedColumns: ["id"]
          },
        ]
      }
      deck_jobs: {
        Row: {
          created_at: string
          created_by: string
          deck_id: string | null
          error: string | null
          id: string
          idempotency_key: string
          result: string | null
          status: string
          steps: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          deck_id?: string | null
          error?: string | null
          id?: string
          idempotency_key: string
          result?: string | null
          status?: string
          steps?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          deck_id?: string | null
          error?: string | null
          id?: string
          idempotency_key?: string
          result?: string | null
          status?: string
          steps?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      deck_reviews: {
        Row: {
          created_at: string
          created_by: string
          deck_id: string
          findings: NonNullable<Json>
          id: string
          model: string
          overall_score: number
          strengths: NonNullable<Json>
          summary: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          deck_id: string
          findings?: NonNullable<Json>
          id?: string
          model: string
          overall_score: number
          strengths?: NonNullable<Json>
          summary?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          deck_id?: string
          findings?: NonNullable<Json>
          id?: string
          model?: string
          overall_score?: number
          strengths?: NonNullable<Json>
          summary?: string
        }
        Relationships: [
          {
            foreignKeyName: "deck_reviews_deck_id_fkey"
            columns: ["deck_id"]
            isOneToOne: false
            referencedRelation: "decks"
            referencedColumns: ["id"]
          },
        ]
      }
      deck_share_views: {
        Row: {
          created_at: string
          deck_id: string
          id: string
          max_slide_reached: number | null
          session_key: string | null
          slides_viewed: number | null
          updated_at: string
          viewed_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deck_id: string
          id?: string
          max_slide_reached?: number | null
          session_key?: string | null
          slides_viewed?: number | null
          updated_at?: string
          viewed_at?: string
        }
        Update: {
          created_at?: string
          deck_id?: string
          id?: string
          max_slide_reached?: number | null
          session_key?: string | null
          slides_viewed?: number | null
          updated_at?: string
          viewed_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "deck_share_views_deck_id_fkey"
            columns: ["deck_id"]
            isOneToOne: false
            referencedRelation: "decks"
            referencedColumns: ["id"]
          },
        ]
      }
      deck_slide_captures: {
        Row: {
          created_at: string
          deck_id: string
          fingerprint: string
          id: string
          mode: string
          plate: string
          position: number
          runs: NonNullable<Json>
          shapes: NonNullable<Json>
          slide_id: string
          updated_at: string
          variant_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deck_id: string
          fingerprint: string
          id?: string
          mode: string
          plate: string
          position?: number
          runs?: NonNullable<Json>
          shapes?: NonNullable<Json>
          slide_id: string
          updated_at?: string
          variant_id: string
        }
        Update: {
          created_at?: string
          deck_id?: string
          fingerprint?: string
          id?: string
          mode?: string
          plate?: string
          position?: number
          runs?: NonNullable<Json>
          shapes?: NonNullable<Json>
          slide_id?: string
          updated_at?: string
          variant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "deck_slide_captures_deck_id_fkey"
            columns: ["deck_id"]
            isOneToOne: false
            referencedRelation: "decks"
            referencedColumns: ["id"]
          },
        ]
      }
      deck_slides: {
        Row: {
          ai_change_log: NonNullable<Json>
          content: NonNullable<Json>
          created_at: string
          deck_id: string
          id: string
          layout_id: string
          notes: string | null
          position: number
          section_id: string | null
          source_module_id: string | null
          updated_at: string
          variant_id: string
        }
        ComputedFields: never
        Insert: {
          ai_change_log?: NonNullable<Json>
          content?: NonNullable<Json>
          created_at?: string
          deck_id: string
          id?: string
          layout_id: string
          notes?: string | null
          position: number
          section_id?: string | null
          source_module_id?: string | null
          updated_at?: string
          variant_id: string
        }
        Update: {
          ai_change_log?: NonNullable<Json>
          content?: NonNullable<Json>
          created_at?: string
          deck_id?: string
          id?: string
          layout_id?: string
          notes?: string | null
          position?: number
          section_id?: string | null
          source_module_id?: string | null
          updated_at?: string
          variant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "deck_slides_deck_id_fkey"
            columns: ["deck_id"]
            isOneToOne: false
            referencedRelation: "decks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deck_slides_layout_id_fkey"
            columns: ["layout_id"]
            isOneToOne: false
            referencedRelation: "layout_frameworks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deck_slides_section_id_fkey"
            columns: ["section_id"]
            isOneToOne: false
            referencedRelation: "section_frameworks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deck_slides_source_module_id_fkey"
            columns: ["source_module_id"]
            isOneToOne: false
            referencedRelation: "slide_modules"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deck_slides_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "module_variants"
            referencedColumns: ["id"]
          },
        ]
      }
      deck_translations: {
        Row: {
          created_at: string
          created_by: string
          engine: string
          error: string | null
          human_review: boolean
          id: string
          job_ref: string | null
          mode: string
          progress_current: number
          progress_total: number
          source_deck_id: string
          status: string
          target_lang: string
          translated_deck_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          engine?: string
          error?: string | null
          human_review?: boolean
          id?: string
          job_ref?: string | null
          mode?: string
          progress_current?: number
          progress_total?: number
          source_deck_id: string
          status?: string
          target_lang: string
          translated_deck_id?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          engine?: string
          error?: string | null
          human_review?: boolean
          id?: string
          job_ref?: string | null
          mode?: string
          progress_current?: number
          progress_total?: number
          source_deck_id?: string
          status?: string
          target_lang?: string
          translated_deck_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "deck_translations_source_deck_id_fkey"
            columns: ["source_deck_id"]
            isOneToOne: false
            referencedRelation: "decks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deck_translations_target_lang_fkey"
            columns: ["target_lang"]
            isOneToOne: false
            referencedRelation: "languages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deck_translations_translated_deck_id_fkey"
            columns: ["translated_deck_id"]
            isOneToOne: false
            referencedRelation: "decks"
            referencedColumns: ["id"]
          },
        ]
      }
      deck_versions: {
        Row: {
          change_summary: string | null
          created_at: string
          created_by: string | null
          deck_id: string
          id: string
          snapshot: NonNullable<Json>
          version_number: number
        }
        ComputedFields: never
        Insert: {
          change_summary?: string | null
          created_at?: string
          created_by?: string | null
          deck_id: string
          id?: string
          snapshot: NonNullable<Json>
          version_number: number
        }
        Update: {
          change_summary?: string | null
          created_at?: string
          created_by?: string | null
          deck_id?: string
          id?: string
          snapshot?: NonNullable<Json>
          version_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "deck_versions_deck_id_fkey"
            columns: ["deck_id"]
            isOneToOne: false
            referencedRelation: "decks"
            referencedColumns: ["id"]
          },
        ]
      }
      decks: {
        Row: {
          archetype_id: string | null
          brand_mode_id: string | null
          brief_id: string | null
          context: NonNullable<Json>
          created_at: string
          id: string
          is_template: boolean
          owner_id: string
          review_note: string | null
          review_status: string
          reviewed_at: string | null
          reviewed_by: string | null
          share_expires_at: string | null
          share_token: string | null
          shared_at: string | null
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          archetype_id?: string | null
          brand_mode_id?: string | null
          brief_id?: string | null
          context?: NonNullable<Json>
          created_at?: string
          id?: string
          is_template?: boolean
          owner_id: string
          review_note?: string | null
          review_status?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          share_expires_at?: string | null
          share_token?: string | null
          shared_at?: string | null
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          archetype_id?: string | null
          brand_mode_id?: string | null
          brief_id?: string | null
          context?: NonNullable<Json>
          created_at?: string
          id?: string
          is_template?: boolean
          owner_id?: string
          review_note?: string | null
          review_status?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          share_expires_at?: string | null
          share_token?: string | null
          shared_at?: string | null
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "decks_archetype_id_fkey"
            columns: ["archetype_id"]
            isOneToOne: false
            referencedRelation: "narrative_archetypes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "decks_brand_mode_id_fkey"
            columns: ["brand_mode_id"]
            isOneToOne: false
            referencedRelation: "brand_modes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "decks_brief_id_fkey"
            columns: ["brief_id"]
            isOneToOne: false
            referencedRelation: "briefs"
            referencedColumns: ["id"]
          },
        ]
      }
      demo_overrides: {
        Row: {
          created_at: string
          demo_id: string
          demo_kind: string
          division_key: string
          id: string
          label: string | null
          payload: NonNullable<Json>
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          demo_id: string
          demo_kind: string
          division_key?: string
          id?: string
          label?: string | null
          payload: NonNullable<Json>
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          demo_id?: string
          demo_kind?: string
          division_key?: string
          id?: string
          label?: string | null
          payload?: NonNullable<Json>
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      division_imagery: {
        Row: {
          approved: boolean
          approved_at: string | null
          approved_by: string | null
          collection: string | null
          content_type: string | null
          created_at: string
          division_id: string
          filename: string
          id: string
          is_default_for: string[]
          kind: string
          note: string | null
          prompt: string | null
          size_bytes: number
          storage_path: string
          tags: string[]
          template_kinds: string[]
          updated_at: string
          uploaded_by: string
          variants: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          approved?: boolean
          approved_at?: string | null
          approved_by?: string | null
          collection?: string | null
          content_type?: string | null
          created_at?: string
          division_id: string
          filename: string
          id?: string
          is_default_for?: string[]
          kind?: string
          note?: string | null
          prompt?: string | null
          size_bytes?: number
          storage_path: string
          tags?: string[]
          template_kinds?: string[]
          updated_at?: string
          uploaded_by: string
          variants?: NonNullable<Json>
        }
        Update: {
          approved?: boolean
          approved_at?: string | null
          approved_by?: string | null
          collection?: string | null
          content_type?: string | null
          created_at?: string
          division_id?: string
          filename?: string
          id?: string
          is_default_for?: string[]
          kind?: string
          note?: string | null
          prompt?: string | null
          size_bytes?: number
          storage_path?: string
          tags?: string[]
          template_kinds?: string[]
          updated_at?: string
          uploaded_by?: string
          variants?: NonNullable<Json>
        }
        Relationships: []
      }
      division_quotes: {
        Row: {
          author: string | null
          company: string | null
          created_at: string
          division_id: string
          id: string
          quote: string
          role: string | null
          sort_order: number
          source: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          company?: string | null
          created_at?: string
          division_id: string
          id?: string
          quote: string
          role?: string | null
          sort_order?: number
          source?: string | null
          updated_at?: string
        }
        Update: {
          author?: string | null
          company?: string | null
          created_at?: string
          division_id?: string
          id?: string
          quote?: string
          role?: string | null
          sort_order?: number
          source?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      division_seeds: {
        Row: {
          accent: string | null
          bright_field: string | null
          deep: string | null
          deep_field: string | null
          display_name: string | null
          division_id: string
          logo_dark: string | null
          logo_white: string | null
          updated_at: string
          updated_by: string | null
          why_cards: Json | null
          why_eyebrow: string | null
          why_lines: string[] | null
          why_title: string | null
        }
        ComputedFields: never
        Insert: {
          accent?: string | null
          bright_field?: string | null
          deep?: string | null
          deep_field?: string | null
          display_name?: string | null
          division_id: string
          logo_dark?: string | null
          logo_white?: string | null
          updated_at?: string
          updated_by?: string | null
          why_cards?: Json | null
          why_eyebrow?: string | null
          why_lines?: string[] | null
          why_title?: string | null
        }
        Update: {
          accent?: string | null
          bright_field?: string | null
          deep?: string | null
          deep_field?: string | null
          display_name?: string | null
          division_id?: string
          logo_dark?: string | null
          logo_white?: string | null
          updated_at?: string
          updated_by?: string | null
          why_cards?: Json | null
          why_eyebrow?: string | null
          why_lines?: string[] | null
          why_title?: string | null
        }
        Relationships: []
      }
      division_stats: {
        Row: {
          caption: string | null
          created_at: string
          division_id: string
          id: string
          label: string
          sort_order: number
          source: string | null
          unit: string | null
          updated_at: string
          value: string
        }
        ComputedFields: never
        Insert: {
          caption?: string | null
          created_at?: string
          division_id: string
          id?: string
          label: string
          sort_order?: number
          source?: string | null
          unit?: string | null
          updated_at?: string
          value: string
        }
        Update: {
          caption?: string | null
          created_at?: string
          division_id?: string
          id?: string
          label?: string
          sort_order?: number
          source?: string | null
          unit?: string | null
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
      element_v221_documents: {
        Row: {
          data: NonNullable<Json>
          path: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          data?: NonNullable<Json>
          path: string
          updated_at?: string
        }
        Update: {
          data?: NonNullable<Json>
          path?: string
          updated_at?: string
        }
        Relationships: []
      }
      event_agendas: {
        Row: {
          created_at: string
          created_by: string
          days: NonNullable<Json>
          event_id: string
          id: string
          note: string | null
          published_at: string | null
          published_by: string | null
          sessions: NonNullable<Json>
          source_file: string | null
          source_url: string | null
          status: string
          updated_at: string
          version: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string
          days?: NonNullable<Json>
          event_id: string
          id?: string
          note?: string | null
          published_at?: string | null
          published_by?: string | null
          sessions?: NonNullable<Json>
          source_file?: string | null
          source_url?: string | null
          status?: string
          updated_at?: string
          version: number
        }
        Update: {
          created_at?: string
          created_by?: string
          days?: NonNullable<Json>
          event_id?: string
          id?: string
          note?: string | null
          published_at?: string | null
          published_by?: string | null
          sessions?: NonNullable<Json>
          source_file?: string | null
          source_url?: string | null
          status?: string
          updated_at?: string
          version?: number
        }
        Relationships: []
      }
      event_booklets: {
        Row: {
          agenda: Json | null
          city: string
          config: NonNullable<Json>
          created_at: string
          created_by: string | null
          event_id: string
          id: string
          name: string
          notes: string
          size_id: string
          updated_at: string
          year: number
        }
        ComputedFields: never
        Insert: {
          agenda?: Json | null
          city?: string
          config: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          event_id?: string
          id?: string
          name: string
          notes?: string
          size_id?: string
          updated_at?: string
          year: number
        }
        Update: {
          agenda?: Json | null
          city?: string
          config?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          event_id?: string
          id?: string
          name?: string
          notes?: string
          size_id?: string
          updated_at?: string
          year?: number
        }
        Relationships: []
      }
      event_booths: {
        Row: {
          boothhub_slug: string | null
          created_at: string
          event: string
          has_tv: boolean
          id: string
          kind: string
          name: string
          published_3d: boolean
          sort_order: number
          source_booth_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          boothhub_slug?: string | null
          created_at?: string
          event: string
          has_tv?: boolean
          id?: string
          kind?: string
          name: string
          published_3d?: boolean
          sort_order?: number
          source_booth_id: string
          updated_at?: string
        }
        Update: {
          boothhub_slug?: string | null
          created_at?: string
          event?: string
          has_tv?: boolean
          id?: string
          kind?: string
          name?: string
          published_3d?: boolean
          sort_order?: number
          source_booth_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      event_guide_versions: {
        Row: {
          config: NonNullable<Json>
          created_at: string
          created_by: string | null
          guide_id: string
          id: string
          note: string
          rev: number
        }
        ComputedFields: never
        Insert: {
          config: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          guide_id: string
          id?: string
          note?: string
          rev: number
        }
        Update: {
          config?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          guide_id?: string
          id?: string
          note?: string
          rev?: number
        }
        Relationships: [
          {
            foreignKeyName: "event_guide_versions_guide_id_fkey"
            columns: ["guide_id"]
            isOneToOne: false
            referencedRelation: "event_guides"
            referencedColumns: ["id"]
          },
        ]
      }
      event_guides: {
        Row: {
          city: string
          config: NonNullable<Json>
          created_at: string
          created_by: string | null
          event_id: string
          id: string
          name: string
          notes: string
          size_id: string
          updated_at: string
          year: number
        }
        ComputedFields: never
        Insert: {
          city?: string
          config?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          event_id?: string
          id?: string
          name: string
          notes?: string
          size_id?: string
          updated_at?: string
          year?: number
        }
        Update: {
          city?: string
          config?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          event_id?: string
          id?: string
          name?: string
          notes?: string
          size_id?: string
          updated_at?: string
          year?: number
        }
        Relationships: []
      }
      event_intake_items: {
        Row: {
          created_at: string
          event_id: string
          file_path: string | null
          id: string
          item_key: string
          note: string | null
          source_url: string | null
          status: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_id: string
          file_path?: string | null
          id?: string
          item_key: string
          note?: string | null
          source_url?: string | null
          status?: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          event_id?: string
          file_path?: string | null
          id?: string
          item_key?: string
          note?: string | null
          source_url?: string | null
          status?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      event_map_floors: {
        Row: {
          created_at: string
          created_by: string | null
          event_id: string
          floor_key: string
          h: number | null
          id: string
          labels: NonNullable<Json>
          marker: string
          position: number
          room_colours: NonNullable<Json>
          room_uses: NonNullable<Json>
          shapes: NonNullable<Json>
          source_kind: string
          source_name: string | null
          title: string
          updated_at: string
          updated_by: string | null
          venue_floor_id: string | null
          w: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          event_id: string
          floor_key: string
          h?: number | null
          id?: string
          labels?: NonNullable<Json>
          marker?: string
          position?: number
          room_colours?: NonNullable<Json>
          room_uses?: NonNullable<Json>
          shapes?: NonNullable<Json>
          source_kind?: string
          source_name?: string | null
          title?: string
          updated_at?: string
          updated_by?: string | null
          venue_floor_id?: string | null
          w?: number | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          event_id?: string
          floor_key?: string
          h?: number | null
          id?: string
          labels?: NonNullable<Json>
          marker?: string
          position?: number
          room_colours?: NonNullable<Json>
          room_uses?: NonNullable<Json>
          shapes?: NonNullable<Json>
          source_kind?: string
          source_name?: string | null
          title?: string
          updated_at?: string
          updated_by?: string | null
          venue_floor_id?: string | null
          w?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "event_map_floors_venue_floor_id_fkey"
            columns: ["venue_floor_id"]
            isOneToOne: false
            referencedRelation: "venue_floors"
            referencedColumns: ["id"]
          },
        ]
      }
      event_photos: {
        Row: {
          album: string
          created_at: string
          created_by: string | null
          division: string | null
          event_id: string
          guide_status: string | null
          guide_status_at: string | null
          guide_status_by: string | null
          height: number | null
          id: string
          marketing_at: string | null
          marketing_by: string | null
          marketing_ok: boolean
          original_name: string
          panel_id: string | null
          path: string
          print_note: string | null
          room: string | null
          sign_kind: string | null
          sign_kind_source: string
          thumb_path: string
          updated_at: string
          width: number | null
        }
        ComputedFields: never
        Insert: {
          album: string
          created_at?: string
          created_by?: string | null
          division?: string | null
          event_id: string
          guide_status?: string | null
          guide_status_at?: string | null
          guide_status_by?: string | null
          height?: number | null
          id?: string
          marketing_at?: string | null
          marketing_by?: string | null
          marketing_ok?: boolean
          original_name: string
          panel_id?: string | null
          path: string
          print_note?: string | null
          room?: string | null
          sign_kind?: string | null
          sign_kind_source?: string
          thumb_path: string
          updated_at?: string
          width?: number | null
        }
        Update: {
          album?: string
          created_at?: string
          created_by?: string | null
          division?: string | null
          event_id?: string
          guide_status?: string | null
          guide_status_at?: string | null
          guide_status_by?: string | null
          height?: number | null
          id?: string
          marketing_at?: string | null
          marketing_by?: string | null
          marketing_ok?: boolean
          original_name?: string
          panel_id?: string | null
          path?: string
          print_note?: string | null
          room?: string | null
          sign_kind?: string | null
          sign_kind_source?: string
          thumb_path?: string
          updated_at?: string
          width?: number | null
        }
        Relationships: []
      }
      event_pillar_versions: {
        Row: {
          config: NonNullable<Json>
          created_at: string
          division_id: string | null
          edition_id: string | null
          event_label: string
          id: string
          name: string
          notes: string
          scope: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          config: NonNullable<Json>
          created_at?: string
          division_id?: string | null
          edition_id?: string | null
          event_label?: string
          id?: string
          name: string
          notes?: string
          scope?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          config?: NonNullable<Json>
          created_at?: string
          division_id?: string | null
          edition_id?: string | null
          event_label?: string
          id?: string
          name?: string
          notes?: string
          scope?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      event_rooms: {
        Row: {
          created_at: string
          created_by: string
          event_id: string
          id: string
          note: string | null
          published_at: string | null
          published_by: string | null
          rooms: NonNullable<Json>
          source_file: string | null
          source_page: string | null
          source_url: string | null
          status: string
          updated_at: string
          verified_at: string | null
          verified_by: string | null
          version: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string
          event_id: string
          id?: string
          note?: string | null
          published_at?: string | null
          published_by?: string | null
          rooms?: NonNullable<Json>
          source_file?: string | null
          source_page?: string | null
          source_url?: string | null
          status?: string
          updated_at?: string
          verified_at?: string | null
          verified_by?: string | null
          version: number
        }
        Update: {
          created_at?: string
          created_by?: string
          event_id?: string
          id?: string
          note?: string | null
          published_at?: string | null
          published_by?: string | null
          rooms?: NonNullable<Json>
          source_file?: string | null
          source_page?: string | null
          source_url?: string | null
          status?: string
          updated_at?: string
          verified_at?: string | null
          verified_by?: string | null
          version?: number
        }
        Relationships: []
      }
      event_sign_sets: {
        Row: {
          choices: NonNullable<Json>
          copied_from: string | null
          created_at: string
          created_by: string | null
          event_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          choices?: NonNullable<Json>
          copied_from?: string | null
          created_at?: string
          created_by?: string | null
          event_id: string
          updated_at?: string
        }
        Update: {
          choices?: NonNullable<Json>
          copied_from?: string | null
          created_at?: string
          created_by?: string | null
          event_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      event_signs: {
        Row: {
          created_at: string
          created_by: string | null
          event_id: string
          fields: NonNullable<Json>
          id: string
          spot_id: string
          status: string
          template_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          event_id: string
          fields?: NonNullable<Json>
          id?: string
          spot_id: string
          status?: string
          template_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          event_id?: string
          fields?: NonNullable<Json>
          id?: string
          spot_id?: string
          status?: string
          template_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_signs_spot_id_fkey"
            columns: ["spot_id"]
            isOneToOne: false
            referencedRelation: "venue_sign_spots"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_signs_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "sign_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      event_venue_knowledge: {
        Row: {
          body: string
          city: string
          created_at: string
          created_by: string | null
          embedding: string | null
          event_id: string
          facts: NonNullable<Json>
          fingerprint: string
          id: string
          kind: string
          model: string | null
          panel_id: string | null
          source: string
          template_family_id: string | null
          title: string
          updated_at: string
          venue: string
        }
        ComputedFields: never
        Insert: {
          body: string
          city: string
          created_at?: string
          created_by?: string | null
          embedding?: string | null
          event_id?: string
          facts?: NonNullable<Json>
          fingerprint: string
          id?: string
          kind: string
          model?: string | null
          panel_id?: string | null
          source?: string
          template_family_id?: string | null
          title: string
          updated_at?: string
          venue?: string
        }
        Update: {
          body?: string
          city?: string
          created_at?: string
          created_by?: string | null
          embedding?: string | null
          event_id?: string
          facts?: NonNullable<Json>
          fingerprint?: string
          id?: string
          kind?: string
          model?: string | null
          panel_id?: string | null
          source?: string
          template_family_id?: string | null
          title?: string
          updated_at?: string
          venue?: string
        }
        Relationships: []
      }
      event_venue_pages: {
        Row: {
          address: string
          city: string
          country: string
          created_at: string
          created_by: string | null
          directions_url: string
          event_id: string
          id: string
          lat: number | null
          lng: number | null
          map_note: string
          map_zoom: number
          notes: string
          opening_times: NonNullable<Json>
          photo_credit: string
          photo_id: string
          photo_path: string
          postcode: string
          site_url: string
          slug: string
          support_email: string
          travel: NonNullable<Json>
          updated_at: string
          venue: string
          wifi: string
        }
        ComputedFields: never
        Insert: {
          address?: string
          city?: string
          country?: string
          created_at?: string
          created_by?: string | null
          directions_url?: string
          event_id?: string
          id?: string
          lat?: number | null
          lng?: number | null
          map_note?: string
          map_zoom?: number
          notes?: string
          opening_times?: NonNullable<Json>
          photo_credit?: string
          photo_id?: string
          photo_path?: string
          postcode?: string
          site_url?: string
          slug: string
          support_email?: string
          travel?: NonNullable<Json>
          updated_at?: string
          venue?: string
          wifi?: string
        }
        Update: {
          address?: string
          city?: string
          country?: string
          created_at?: string
          created_by?: string | null
          directions_url?: string
          event_id?: string
          id?: string
          lat?: number | null
          lng?: number | null
          map_note?: string
          map_zoom?: number
          notes?: string
          opening_times?: NonNullable<Json>
          photo_credit?: string
          photo_id?: string
          photo_path?: string
          postcode?: string
          site_url?: string
          slug?: string
          support_email?: string
          travel?: NonNullable<Json>
          updated_at?: string
          venue?: string
          wifi?: string
        }
        Relationships: []
      }
      event_venue_research: {
        Row: {
          confirmed_by: string | null
          created_at: string
          created_by: string | null
          event_id: string
          id: string
          item_key: string
          label: string
          query: string | null
          source_title: string | null
          source_url: string
          status: string
          updated_at: string
          value: string
        }
        ComputedFields: never
        Insert: {
          confirmed_by?: string | null
          created_at?: string
          created_by?: string | null
          event_id: string
          id?: string
          item_key: string
          label: string
          query?: string | null
          source_title?: string | null
          source_url: string
          status?: string
          updated_at?: string
          value: string
        }
        Update: {
          confirmed_by?: string | null
          created_at?: string
          created_by?: string | null
          event_id?: string
          id?: string
          item_key?: string
          label?: string
          query?: string | null
          source_title?: string | null
          source_url?: string
          status?: string
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
      event_venues: {
        Row: {
          created_at: string
          created_by: string | null
          event_id: string
          updated_at: string
          venue_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          event_id: string
          updated_at?: string
          venue_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          event_id?: string
          updated_at?: string
          venue_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_venues_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      globallink_config: {
        Row: {
          batch_size: number
          callback_url: string | null
          created_at: string
          default_source_lang: string
          enforce_glossary: boolean
          human_review_default: boolean
          id: boolean
          notes: string | null
          project_code: string | null
          request_timeout_ms: number
          submitter_override: string | null
          updated_at: string
          updated_by: string | null
          use_translation_memory: boolean
          workflow: string
        }
        ComputedFields: never
        Insert: {
          batch_size?: number
          callback_url?: string | null
          created_at?: string
          default_source_lang?: string
          enforce_glossary?: boolean
          human_review_default?: boolean
          id?: boolean
          notes?: string | null
          project_code?: string | null
          request_timeout_ms?: number
          submitter_override?: string | null
          updated_at?: string
          updated_by?: string | null
          use_translation_memory?: boolean
          workflow?: string
        }
        Update: {
          batch_size?: number
          callback_url?: string | null
          created_at?: string
          default_source_lang?: string
          enforce_glossary?: boolean
          human_review_default?: boolean
          id?: boolean
          notes?: string | null
          project_code?: string | null
          request_timeout_ms?: number
          submitter_override?: string | null
          updated_at?: string
          updated_by?: string | null
          use_translation_memory?: boolean
          workflow?: string
        }
        Relationships: []
      }
      globallink_share_activity: {
        Row: {
          created_at: string
          deck_id: string | null
          deck_title: string | null
          error_message: string | null
          file_name: string
          file_size_bytes: number | null
          id: string
          share_url: string | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deck_id?: string | null
          deck_title?: string | null
          error_message?: string | null
          file_name: string
          file_size_bytes?: number | null
          id?: string
          share_url?: string | null
          status: string
          user_id: string
        }
        Update: {
          created_at?: string
          deck_id?: string | null
          deck_title?: string | null
          error_message?: string | null
          file_name?: string
          file_size_bytes?: number | null
          id?: string
          share_url?: string | null
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      globallink_share_settings: {
        Row: {
          auto_share_on_export: boolean
          created_at: string
          default_folder: string | null
          default_link_expiry_days: number
          id: boolean
          notify_recipients: boolean
          password_protect: boolean
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          auto_share_on_export?: boolean
          created_at?: string
          default_folder?: string | null
          default_link_expiry_days?: number
          id?: boolean
          notify_recipients?: boolean
          password_protect?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          auto_share_on_export?: boolean
          created_at?: string
          default_folder?: string | null
          default_link_expiry_days?: number
          id?: boolean
          notify_recipients?: boolean
          password_protect?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      glossary_terms: {
        Row: {
          created_at: string
          created_by: string | null
          do_not_translate: boolean
          id: string
          notes: string | null
          scope: string
          scope_id: string | null
          term: string
          translations: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          do_not_translate?: boolean
          id?: string
          notes?: string | null
          scope?: string
          scope_id?: string | null
          term: string
          translations?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          do_not_translate?: boolean
          id?: string
          notes?: string | null
          scope?: string
          scope_id?: string | null
          term?: string
          translations?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      imagery_events: {
        Row: {
          brand_id: string | null
          created_at: string
          event_type: string
          id: string
          image_id: string
          memory_used: boolean | null
          meta: Json | null
          prompt: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          brand_id?: string | null
          created_at?: string
          event_type: string
          id?: string
          image_id: string
          memory_used?: boolean | null
          meta?: Json | null
          prompt?: string | null
          user_id?: string | null
        }
        Update: {
          brand_id?: string | null
          created_at?: string
          event_type?: string
          id?: string
          image_id?: string
          memory_used?: boolean | null
          meta?: Json | null
          prompt?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      imported_decks: {
        Row: {
          chunk_count: number
          created_at: string
          division_id: string
          embedded_at: string | null
          error: string | null
          extras: Json | null
          file_size: number
          id: string
          original_filename: string
          sections: NonNullable<Json>
          slide_count: number
          slides: NonNullable<Json>
          status: string
          storage_path: string
          templates: NonNullable<Json>
          theme: Json | null
          updated_at: string
          uploaded_by: string
        }
        ComputedFields: never
        Insert: {
          chunk_count?: number
          created_at?: string
          division_id: string
          embedded_at?: string | null
          error?: string | null
          extras?: Json | null
          file_size?: number
          id?: string
          original_filename: string
          sections?: NonNullable<Json>
          slide_count?: number
          slides?: NonNullable<Json>
          status?: string
          storage_path: string
          templates?: NonNullable<Json>
          theme?: Json | null
          updated_at?: string
          uploaded_by: string
        }
        Update: {
          chunk_count?: number
          created_at?: string
          division_id?: string
          embedded_at?: string | null
          error?: string | null
          extras?: Json | null
          file_size?: number
          id?: string
          original_filename?: string
          sections?: NonNullable<Json>
          slide_count?: number
          slides?: NonNullable<Json>
          status?: string
          storage_path?: string
          templates?: NonNullable<Json>
          theme?: Json | null
          updated_at?: string
          uploaded_by?: string
        }
        Relationships: []
      }
      internal_job_tokens: {
        Row: {
          name: string
          token: string
        }
        ComputedFields: never
        Insert: {
          name: string
          token?: string
        }
        Update: {
          name?: string
          token?: string
        }
        Relationships: []
      }
      kiosk_layer_edits: {
        Row: {
          booth_id: string
          edits: NonNullable<Json>
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          booth_id: string
          edits?: NonNullable<Json>
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          booth_id?: string
          edits?: NonNullable<Json>
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      kit_qr_downloads: {
        Row: {
          created_at: string
          format: string
          id: string
          kit_id: string
          kit_label: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          format: string
          id?: string
          kit_id: string
          kit_label?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          format?: string
          id?: string
          kit_id?: string
          kit_label?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      knowledge_entries: {
        Row: {
          body: string
          created_at: string
          created_by: string | null
          expires_at: string | null
          id: string
          kind: Database["public"]["Enums"]["knowledge_kind"]
          owner_division_id: string
          shared_with_division_ids: string[]
          sources: string[]
          tags: string[]
          title: string
          updated_at: string
          visibility: Database["public"]["Enums"]["knowledge_visibility"]
        }
        ComputedFields: never
        Insert: {
          body?: string
          created_at?: string
          created_by?: string | null
          expires_at?: string | null
          id?: string
          kind?: Database["public"]["Enums"]["knowledge_kind"]
          owner_division_id: string
          shared_with_division_ids?: string[]
          sources?: string[]
          tags?: string[]
          title: string
          updated_at?: string
          visibility?: Database["public"]["Enums"]["knowledge_visibility"]
        }
        Update: {
          body?: string
          created_at?: string
          created_by?: string | null
          expires_at?: string | null
          id?: string
          kind?: Database["public"]["Enums"]["knowledge_kind"]
          owner_division_id?: string
          shared_with_division_ids?: string[]
          sources?: string[]
          tags?: string[]
          title?: string
          updated_at?: string
          visibility?: Database["public"]["Enums"]["knowledge_visibility"]
        }
        Relationships: []
      }
      languages: {
        Row: {
          active: boolean
          created_at: string
          id: string
          label: string
          native: string
          rtl: boolean
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          id: string
          label: string
          native: string
          rtl?: boolean
          sort_order?: number
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          id?: string
          label?: string
          native?: string
          rtl?: boolean
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      layout_frameworks: {
        Row: {
          description: string | null
          id: string
          name: string
          zones: string[]
        }
        ComputedFields: never
        Insert: {
          description?: string | null
          id: string
          name: string
          zones?: string[]
        }
        Update: {
          description?: string | null
          id?: string
          name?: string
          zones?: string[]
        }
        Relationships: []
      }
      learning_signals: {
        Row: {
          city: string | null
          created_at: string
          created_by: string
          detail: NonNullable<Json>
          distilled_at: string | null
          division_id: string | null
          event_id: string | null
          id: string
          source: string
          subject_id: string | null
          subject_type: string | null
          summary: string
        }
        ComputedFields: never
        Insert: {
          city?: string | null
          created_at?: string
          created_by: string
          detail?: NonNullable<Json>
          distilled_at?: string | null
          division_id?: string | null
          event_id?: string | null
          id?: string
          source: string
          subject_id?: string | null
          subject_type?: string | null
          summary: string
        }
        Update: {
          city?: string | null
          created_at?: string
          created_by?: string
          detail?: NonNullable<Json>
          distilled_at?: string | null
          division_id?: string | null
          event_id?: string | null
          id?: string
          source?: string
          subject_id?: string | null
          subject_type?: string | null
          summary?: string
        }
        Relationships: []
      }
      learning_suggestions: {
        Row: {
          body: string
          city: string | null
          created_at: string
          created_by: string
          decided_at: string | null
          decided_by: string | null
          decision_note: string | null
          division_id: string | null
          event_id: string | null
          event_knowledge_id: string | null
          evidence_signal_ids: string[]
          id: string
          kind: string
          knowledge_entry_id: string | null
          status: string
          title: string
        }
        ComputedFields: never
        Insert: {
          body: string
          city?: string | null
          created_at?: string
          created_by: string
          decided_at?: string | null
          decided_by?: string | null
          decision_note?: string | null
          division_id?: string | null
          event_id?: string | null
          event_knowledge_id?: string | null
          evidence_signal_ids?: string[]
          id?: string
          kind: string
          knowledge_entry_id?: string | null
          status?: string
          title: string
        }
        Update: {
          body?: string
          city?: string | null
          created_at?: string
          created_by?: string
          decided_at?: string | null
          decided_by?: string | null
          decision_note?: string | null
          division_id?: string | null
          event_id?: string | null
          event_knowledge_id?: string | null
          evidence_signal_ids?: string[]
          id?: string
          kind?: string
          knowledge_entry_id?: string | null
          status?: string
          title?: string
        }
        Relationships: []
      }
      library_slide_examples: {
        Row: {
          brand_mode_id: string | null
          bullets: string[]
          created_at: string
          division_id: string
          id: string
          image_paths: string[]
          imported_deck_id: string | null
          notes: string
          slide_index: number
          submitted_by: string
          title: string
        }
        ComputedFields: never
        Insert: {
          brand_mode_id?: string | null
          bullets?: string[]
          created_at?: string
          division_id: string
          id?: string
          image_paths?: string[]
          imported_deck_id?: string | null
          notes?: string
          slide_index?: number
          submitted_by: string
          title?: string
        }
        Update: {
          brand_mode_id?: string | null
          bullets?: string[]
          created_at?: string
          division_id?: string
          id?: string
          image_paths?: string[]
          imported_deck_id?: string | null
          notes?: string
          slide_index?: number
          submitted_by?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "library_slide_examples_imported_deck_id_fkey"
            columns: ["imported_deck_id"]
            isOneToOne: false
            referencedRelation: "imported_decks"
            referencedColumns: ["id"]
          },
        ]
      }
      logo_update_checks: {
        Row: {
          created_at: string
          decided_at: string | null
          decided_by: string | null
          found_logo_url: string
          id: string
          logo_id: string
          previous_logo_url: string | null
          status: string
          website: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          found_logo_url: string
          id?: string
          logo_id: string
          previous_logo_url?: string | null
          status?: string
          website: string
        }
        Update: {
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          found_logo_url?: string
          id?: string
          logo_id?: string
          previous_logo_url?: string | null
          status?: string
          website?: string
        }
        Relationships: [
          {
            foreignKeyName: "logo_update_checks_logo_id_fkey"
            columns: ["logo_id"]
            isOneToOne: false
            referencedRelation: "client_logos"
            referencedColumns: ["id"]
          },
        ]
      }
      london_live_files: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          is_active: boolean
          issued: string
          master_content_type: string | null
          master_filename: string
          master_path: string
          note: string | null
          panel_id: string
          print_filename: string | null
          print_path: string | null
          proof_path: string | null
          trim_h: number | null
          trim_w: number | null
          version: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          issued?: string
          master_content_type?: string | null
          master_filename: string
          master_path: string
          note?: string | null
          panel_id: string
          print_filename?: string | null
          print_path?: string | null
          proof_path?: string | null
          trim_h?: number | null
          trim_w?: number | null
          version: number
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          issued?: string
          master_content_type?: string | null
          master_filename?: string
          master_path?: string
          note?: string | null
          panel_id?: string
          print_filename?: string | null
          print_path?: string | null
          proof_path?: string | null
          trim_h?: number | null
          trim_w?: number | null
          version?: number
        }
        Relationships: []
      }
      london_signage_revisions: {
        Row: {
          author_id: string | null
          changes: NonNullable<Json>
          created_at: string
          id: string
          note: string | null
          overrides: NonNullable<Json>
          panels: NonNullable<Json>
          regen: NonNullable<Json>
          removed_ids: NonNullable<Json>
          restored_from: number | null
          rev: number
        }
        ComputedFields: never
        Insert: {
          author_id?: string | null
          changes?: NonNullable<Json>
          created_at?: string
          id?: string
          note?: string | null
          overrides?: NonNullable<Json>
          panels: NonNullable<Json>
          regen?: NonNullable<Json>
          removed_ids?: NonNullable<Json>
          restored_from?: number | null
          rev: number
        }
        Update: {
          author_id?: string | null
          changes?: NonNullable<Json>
          created_at?: string
          id?: string
          note?: string | null
          overrides?: NonNullable<Json>
          panels?: NonNullable<Json>
          regen?: NonNullable<Json>
          removed_ids?: NonNullable<Json>
          restored_from?: number | null
          rev?: number
        }
        Relationships: []
      }
      module_catalogue_versions: {
        Row: {
          created_at: string
          created_by: string | null
          id: number
          operation: string
          revision: number
          snapshot: NonNullable<Json>
          source_key: string
          source_table: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: never
          operation: string
          revision: number
          snapshot: NonNullable<Json>
          source_key: string
          source_table: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: never
          operation?: string
          revision?: number
          snapshot?: NonNullable<Json>
          source_key?: string
          source_table?: string
        }
        Relationships: []
      }
      module_families: {
        Row: {
          description: string | null
          id: string
          name: string
          review_level: string
        }
        ComputedFields: never
        Insert: {
          description?: string | null
          id: string
          name: string
          review_level?: string
        }
        Update: {
          description?: string | null
          id?: string
          name?: string
          review_level?: string
        }
        Relationships: []
      }
      module_overrides: {
        Row: {
          best_for: string[] | null
          blurb: string | null
          collection: string | null
          content: Json | null
          created_at: string
          density: string | null
          description: string | null
          hero_url: string | null
          hidden: boolean
          id: string
          label: string | null
          look: Json | null
          module_id: string
          notes: string | null
          scope: string
          tags: string[]
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          best_for?: string[] | null
          blurb?: string | null
          collection?: string | null
          content?: Json | null
          created_at?: string
          density?: string | null
          description?: string | null
          hero_url?: string | null
          hidden?: boolean
          id?: string
          label?: string | null
          look?: Json | null
          module_id: string
          notes?: string | null
          scope: string
          tags?: string[]
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          best_for?: string[] | null
          blurb?: string | null
          collection?: string | null
          content?: Json | null
          created_at?: string
          density?: string | null
          description?: string | null
          hero_url?: string | null
          hidden?: boolean
          id?: string
          label?: string | null
          look?: Json | null
          module_id?: string
          notes?: string | null
          scope?: string
          tags?: string[]
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      module_variant_sample_versions: {
        Row: {
          brand_mode_id: string
          content: NonNullable<Json>
          created_at: string
          created_by: string | null
          id: string
          label: string | null
          variant_id: string
        }
        ComputedFields: never
        Insert: {
          brand_mode_id: string
          content?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          id?: string
          label?: string | null
          variant_id: string
        }
        Update: {
          brand_mode_id?: string
          content?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          id?: string
          label?: string | null
          variant_id?: string
        }
        Relationships: []
      }
      module_variant_samples: {
        Row: {
          brand_mode_id: string
          content: NonNullable<Json>
          created_at: string
          id: string
          updated_at: string
          updated_by: string | null
          variant_id: string
        }
        ComputedFields: never
        Insert: {
          brand_mode_id?: string
          content?: NonNullable<Json>
          created_at?: string
          id?: string
          updated_at?: string
          updated_by?: string | null
          variant_id: string
        }
        Update: {
          brand_mode_id?: string
          content?: NonNullable<Json>
          created_at?: string
          id?: string
          updated_at?: string
          updated_by?: string | null
          variant_id?: string
        }
        Relationships: []
      }
      module_variants: {
        Row: {
          capacity: NonNullable<Json>
          description: string | null
          editable_fields: string[]
          fallback_variant_id: string | null
          family_id: string
          id: string
          locked_fields: string[]
          name: string
          permitted_layout_ids: string[]
        }
        ComputedFields: never
        Insert: {
          capacity?: NonNullable<Json>
          description?: string | null
          editable_fields?: string[]
          fallback_variant_id?: string | null
          family_id: string
          id: string
          locked_fields?: string[]
          name: string
          permitted_layout_ids?: string[]
        }
        Update: {
          capacity?: NonNullable<Json>
          description?: string | null
          editable_fields?: string[]
          fallback_variant_id?: string | null
          family_id?: string
          id?: string
          locked_fields?: string[]
          name?: string
          permitted_layout_ids?: string[]
        }
        Relationships: [
          {
            foreignKeyName: "module_variants_family_id_fkey"
            columns: ["family_id"]
            isOneToOne: false
            referencedRelation: "module_families"
            referencedColumns: ["id"]
          },
        ]
      }
      narrative_archetypes: {
        Row: {
          description: string | null
          id: string
          name: string
          section_recipe: string[]
        }
        ComputedFields: never
        Insert: {
          description?: string | null
          id: string
          name: string
          section_recipe?: string[]
        }
        Update: {
          description?: string | null
          id?: string
          name?: string
          section_recipe?: string[]
        }
        Relationships: []
      }
      next_agenda_versions: {
        Row: {
          config: NonNullable<Json>
          created_at: string
          division_id: string
          edition_id: string | null
          event_label: string
          id: string
          name: string
          notes: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          config: NonNullable<Json>
          created_at?: string
          division_id?: string
          edition_id?: string | null
          event_label?: string
          id?: string
          name: string
          notes?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          config?: NonNullable<Json>
          created_at?: string
          division_id?: string
          edition_id?: string | null
          event_label?: string
          id?: string
          name?: string
          notes?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      next_brand_kit_shares: {
        Row: {
          created_at: string
          created_by: string
          expires_at: string
          id: string
          label: string
          revoked: boolean
          token: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string
          expires_at: string
          id?: string
          label?: string
          revoked?: boolean
          token: string
        }
        Update: {
          created_at?: string
          created_by?: string
          expires_at?: string
          id?: string
          label?: string
          revoked?: boolean
          token?: string
        }
        Relationships: []
      }
      next_city_badge_versions: {
        Row: {
          city_label: string
          config: NonNullable<Json>
          created_at: string
          created_by: string
          dates_label: string
          face: string
          id: string
          name: string
          notes: string
          role_label: string
          status: string
          updated_at: string
          venue_label: string
        }
        ComputedFields: never
        Insert: {
          city_label?: string
          config?: NonNullable<Json>
          created_at?: string
          created_by?: string
          dates_label?: string
          face?: string
          id?: string
          name: string
          notes?: string
          role_label?: string
          status?: string
          updated_at?: string
          venue_label?: string
        }
        Update: {
          city_label?: string
          config?: NonNullable<Json>
          created_at?: string
          created_by?: string
          dates_label?: string
          face?: string
          id?: string
          name?: string
          notes?: string
          role_label?: string
          status?: string
          updated_at?: string
          venue_label?: string
        }
        Relationships: []
      }
      next_division_editors: {
        Row: {
          created_at: string
          division_id: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          division_id: string
          id?: string
          user_id: string
        }
        Update: {
          created_at?: string
          division_id?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      notification_prefs: {
        Row: {
          created_at: string
          email_enabled: boolean
          inapp_enabled: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email_enabled?: boolean
          inapp_enabled?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          email_enabled?: boolean
          inapp_enabled?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          actor_id: string | null
          body: string | null
          created_at: string
          id: string
          kind: string
          link: string | null
          read_at: string | null
          request_id: string | null
          subject_id: string | null
          subject_type: string | null
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          body?: string | null
          created_at?: string
          id?: string
          kind: string
          link?: string | null
          read_at?: string | null
          request_id?: string | null
          subject_id?: string | null
          subject_type?: string | null
          title: string
          user_id: string
        }
        Update: {
          actor_id?: string | null
          body?: string | null
          created_at?: string
          id?: string
          kind?: string
          link?: string | null
          read_at?: string | null
          request_id?: string | null
          subject_id?: string | null
          subject_type?: string | null
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      oracle_intelligence: {
        Row: {
          bias_awareness_insights: Json | null
          competitive_overview: Json | null
          confidence_scores: Json | null
          created_at: string
          cross_entity_patterns: Json | null
          cultural_readiness: Json | null
          entity_brain_count: number | null
          id: string
          knowledge_entry_count: number | null
          last_synthesis_at: string | null
          longitudinal_trends: Json | null
          market_landscape: Json | null
          org_summary: string | null
          organization_id: string | null
          portfolio_analysis: Json | null
          strategic_recommendations: Json | null
          synthesis_count: number | null
          synthesis_history: Json | null
          unified_audience_map: Json | null
          unified_voice_profile: Json | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bias_awareness_insights?: Json | null
          competitive_overview?: Json | null
          confidence_scores?: Json | null
          created_at?: string
          cross_entity_patterns?: Json | null
          cultural_readiness?: Json | null
          entity_brain_count?: number | null
          id?: string
          knowledge_entry_count?: number | null
          last_synthesis_at?: string | null
          longitudinal_trends?: Json | null
          market_landscape?: Json | null
          org_summary?: string | null
          organization_id?: string | null
          portfolio_analysis?: Json | null
          strategic_recommendations?: Json | null
          synthesis_count?: number | null
          synthesis_history?: Json | null
          unified_audience_map?: Json | null
          unified_voice_profile?: Json | null
          updated_at?: string
        }
        Update: {
          bias_awareness_insights?: Json | null
          competitive_overview?: Json | null
          confidence_scores?: Json | null
          created_at?: string
          cross_entity_patterns?: Json | null
          cultural_readiness?: Json | null
          entity_brain_count?: number | null
          id?: string
          knowledge_entry_count?: number | null
          last_synthesis_at?: string | null
          longitudinal_trends?: Json | null
          market_landscape?: Json | null
          org_summary?: string | null
          organization_id?: string | null
          portfolio_analysis?: Json | null
          strategic_recommendations?: Json | null
          synthesis_count?: number | null
          synthesis_history?: Json | null
          unified_audience_map?: Json | null
          unified_voice_profile?: Json | null
          updated_at?: string
        }
        Relationships: []
      }
      oracle_knowledge_base: {
        Row: {
          category: string | null
          content: string
          content_type: string
          created_at: string
          created_by: string | null
          embedding_hash: string | null
          id: string
          is_active: boolean
          metadata: Json | null
          organization_id: string | null
          source_entity_id: string | null
          source_entity_type: string | null
          source_type: string | null
          tags: string[] | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          content: string
          content_type?: string
          created_at?: string
          created_by?: string | null
          embedding_hash?: string | null
          id?: string
          is_active?: boolean
          metadata?: Json | null
          organization_id?: string | null
          source_entity_id?: string | null
          source_entity_type?: string | null
          source_type?: string | null
          tags?: string[] | null
          title: string
          updated_at?: string
        }
        Update: {
          category?: string | null
          content?: string
          content_type?: string
          created_at?: string
          created_by?: string | null
          embedding_hash?: string | null
          id?: string
          is_active?: boolean
          metadata?: Json | null
          organization_id?: string | null
          source_entity_id?: string | null
          source_entity_type?: string | null
          source_type?: string | null
          tags?: string[] | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      partner_submissions: {
        Row: {
          created_at: string
          designer_email: string | null
          designer_name: string
          file_name: string
          file_path: string
          id: string
          note: string | null
          pack_version: string | null
          review_note: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          share_id: string | null
          status: string
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          designer_email?: string | null
          designer_name: string
          file_name: string
          file_path: string
          id?: string
          note?: string | null
          pack_version?: string | null
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          share_id?: string | null
          status?: string
          title: string
        }
        Update: {
          created_at?: string
          designer_email?: string | null
          designer_name?: string
          file_name?: string
          file_path?: string
          id?: string
          note?: string | null
          pack_version?: string | null
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          share_id?: string | null
          status?: string
          title?: string
        }
        Relationships: []
      }
      pdf_extractions: {
        Row: {
          category: string | null
          char_count: number
          chunk_count: number
          content_hash: string | null
          created_at: string
          description: string | null
          embedded_at: string | null
          entity_name: string | null
          entity_slug: string
          entity_type: string
          error: string | null
          extracted_at: string | null
          extracted_text: string | null
          id: string
          section: string | null
          source: string | null
          source_url: string
          status: string
          thumbnail_url: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          char_count?: number
          chunk_count?: number
          content_hash?: string | null
          created_at?: string
          description?: string | null
          embedded_at?: string | null
          entity_name?: string | null
          entity_slug: string
          entity_type: string
          error?: string | null
          extracted_at?: string | null
          extracted_text?: string | null
          id?: string
          section?: string | null
          source?: string | null
          source_url: string
          status?: string
          thumbnail_url?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          category?: string | null
          char_count?: number
          chunk_count?: number
          content_hash?: string | null
          created_at?: string
          description?: string | null
          embedded_at?: string | null
          entity_name?: string | null
          entity_slug?: string
          entity_type?: string
          error?: string | null
          extracted_at?: string | null
          extracted_text?: string | null
          id?: string
          section?: string | null
          source?: string | null
          source_url?: string
          status?: string
          thumbnail_url?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      print_assets: {
        Row: {
          brand_mode_id: string | null
          brief_id: string | null
          content: NonNullable<Json>
          context: NonNullable<Json>
          created_at: string
          id: string
          kind: string
          owner_id: string
          share_expires_at: string | null
          share_token: string | null
          shared_at: string | null
          source_deck_id: string | null
          source_file: string | null
          source_module_ids: string[]
          source_page: string | null
          source_slide_ids: string[]
          status: string
          title: string
          updated_at: string
          v221_conversion: Json | null
          v221_original_content: Json | null
          verified_at: string | null
          verified_by: string | null
        }
        ComputedFields: never
        Insert: {
          brand_mode_id?: string | null
          brief_id?: string | null
          content?: NonNullable<Json>
          context?: NonNullable<Json>
          created_at?: string
          id?: string
          kind?: string
          owner_id: string
          share_expires_at?: string | null
          share_token?: string | null
          shared_at?: string | null
          source_deck_id?: string | null
          source_file?: string | null
          source_module_ids?: string[]
          source_page?: string | null
          source_slide_ids?: string[]
          status?: string
          title: string
          updated_at?: string
          v221_conversion?: Json | null
          v221_original_content?: Json | null
          verified_at?: string | null
          verified_by?: string | null
        }
        Update: {
          brand_mode_id?: string | null
          brief_id?: string | null
          content?: NonNullable<Json>
          context?: NonNullable<Json>
          created_at?: string
          id?: string
          kind?: string
          owner_id?: string
          share_expires_at?: string | null
          share_token?: string | null
          shared_at?: string | null
          source_deck_id?: string | null
          source_file?: string | null
          source_module_ids?: string[]
          source_page?: string | null
          source_slide_ids?: string[]
          status?: string
          title?: string
          updated_at?: string
          v221_conversion?: Json | null
          v221_original_content?: Json | null
          verified_at?: string | null
          verified_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "print_assets_brand_mode_id_fkey"
            columns: ["brand_mode_id"]
            isOneToOne: false
            referencedRelation: "brand_modes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "print_assets_brief_id_fkey"
            columns: ["brief_id"]
            isOneToOne: false
            referencedRelation: "briefs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "print_assets_source_deck_id_fkey"
            columns: ["source_deck_id"]
            isOneToOne: false
            referencedRelation: "decks"
            referencedColumns: ["id"]
          },
        ]
      }
      print_page_templates: {
        Row: {
          created_at: string
          description: string | null
          division_id: string | null
          hidden: boolean
          id: string
          kind: string
          layout: NonNullable<Json>
          owner_id: string
          scope: string
          sections: NonNullable<Json>
          source_asset_id: string | null
          source_library_item_id: string | null
          tags: string[]
          thumbnail_url: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          division_id?: string | null
          hidden?: boolean
          id?: string
          kind?: string
          layout?: NonNullable<Json>
          owner_id: string
          scope?: string
          sections?: NonNullable<Json>
          source_asset_id?: string | null
          source_library_item_id?: string | null
          tags?: string[]
          thumbnail_url?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          division_id?: string | null
          hidden?: boolean
          id?: string
          kind?: string
          layout?: NonNullable<Json>
          owner_id?: string
          scope?: string
          sections?: NonNullable<Json>
          source_asset_id?: string | null
          source_library_item_id?: string | null
          tags?: string[]
          thumbnail_url?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          display_name: string | null
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name?: string | null
          id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          display_name?: string | null
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      saved_modules: {
        Row: {
          backdrop: Json | null
          brand_mode: string | null
          content: NonNullable<Json>
          created_at: string
          description: string | null
          division_id: string | null
          file_name: string | null
          file_path: string | null
          file_size: number | null
          id: string
          owner_id: string
          role: string | null
          save_kind: Database["public"]["Enums"]["module_save_kind"]
          source_deck_id: string | null
          source_slide_id: string | null
          sub_company: string | null
          tags: string[]
          thumbnail_url: string | null
          title: string
          updated_at: string
          variant_id: string
        }
        ComputedFields: never
        Insert: {
          backdrop?: Json | null
          brand_mode?: string | null
          content?: NonNullable<Json>
          created_at?: string
          description?: string | null
          division_id?: string | null
          file_name?: string | null
          file_path?: string | null
          file_size?: number | null
          id?: string
          owner_id: string
          role?: string | null
          save_kind?: Database["public"]["Enums"]["module_save_kind"]
          source_deck_id?: string | null
          source_slide_id?: string | null
          sub_company?: string | null
          tags?: string[]
          thumbnail_url?: string | null
          title: string
          updated_at?: string
          variant_id: string
        }
        Update: {
          backdrop?: Json | null
          brand_mode?: string | null
          content?: NonNullable<Json>
          created_at?: string
          description?: string | null
          division_id?: string | null
          file_name?: string | null
          file_path?: string | null
          file_size?: number | null
          id?: string
          owner_id?: string
          role?: string | null
          save_kind?: Database["public"]["Enums"]["module_save_kind"]
          source_deck_id?: string | null
          source_slide_id?: string | null
          sub_company?: string | null
          tags?: string[]
          thumbnail_url?: string | null
          title?: string
          updated_at?: string
          variant_id?: string
        }
        Relationships: []
      }
      section_frameworks: {
        Row: {
          id: string
          name: string
          permitted_family_ids: string[]
          purpose: string | null
        }
        ComputedFields: never
        Insert: {
          id: string
          name: string
          permitted_family_ids?: string[]
          purpose?: string | null
        }
        Update: {
          id?: string
          name?: string
          permitted_family_ids?: string[]
          purpose?: string | null
        }
        Relationships: []
      }
      sign_templates: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          created_at: string
          created_by: string
          edits: NonNullable<Json>
          fields: NonNullable<Json>
          h_in: number
          id: string
          kind: string
          layout_id: string
          name: string
          review_note: string | null
          source_label: string | null
          status: string
          updated_at: string
          w_in: number
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          created_by?: string
          edits?: NonNullable<Json>
          fields?: NonNullable<Json>
          h_in: number
          id?: string
          kind: string
          layout_id: string
          name: string
          review_note?: string | null
          source_label?: string | null
          status?: string
          updated_at?: string
          w_in: number
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          created_by?: string
          edits?: NonNullable<Json>
          fields?: NonNullable<Json>
          h_in?: number
          id?: string
          kind?: string
          layout_id?: string
          name?: string
          review_note?: string | null
          source_label?: string | null
          status?: string
          updated_at?: string
          w_in?: number
        }
        Relationships: []
      }
      sjb_master_asset_removals: {
        Row: {
          asset_id: string
          removed_at: string
        }
        ComputedFields: never
        Insert: {
          asset_id: string
          removed_at?: string
        }
        Update: {
          asset_id?: string
          removed_at?: string
        }
        Relationships: []
      }
      sjb_set5_asset_removals: {
        Row: {
          asset_id: string
          removed_at: string
        }
        ComputedFields: never
        Insert: {
          asset_id: string
          removed_at?: string
        }
        Update: {
          asset_id?: string
          removed_at?: string
        }
        Relationships: []
      }
      skin_backdrops: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          image_url: string
          prompt: string
          scene: string
          skin_code: string
          storage_path: string
          take: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          image_url: string
          prompt: string
          scene?: string
          skin_code: string
          storage_path: string
          take?: number
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          image_url?: string
          prompt?: string
          scene?: string
          skin_code?: string
          storage_path?: string
          take?: number
        }
        Relationships: []
      }
      slide_modules: {
        Row: {
          approval_status: string
          approved_at: string | null
          brand_mode_id: string | null
          content: NonNullable<Json>
          content_hash: string | null
          created_at: string
          expires_at: string | null
          id: string
          layout_id: string
          owner_id: string | null
          review_notes: string | null
          reviewer_id: string | null
          source_deck: string | null
          submitted_at: string | null
          tags: NonNullable<Json>
          thumbnail_url: string | null
          title: string | null
          updated_at: string
          variant_id: string
        }
        ComputedFields: never
        Insert: {
          approval_status?: string
          approved_at?: string | null
          brand_mode_id?: string | null
          content?: NonNullable<Json>
          content_hash?: string | null
          created_at?: string
          expires_at?: string | null
          id?: string
          layout_id: string
          owner_id?: string | null
          review_notes?: string | null
          reviewer_id?: string | null
          source_deck?: string | null
          submitted_at?: string | null
          tags?: NonNullable<Json>
          thumbnail_url?: string | null
          title?: string | null
          updated_at?: string
          variant_id: string
        }
        Update: {
          approval_status?: string
          approved_at?: string | null
          brand_mode_id?: string | null
          content?: NonNullable<Json>
          content_hash?: string | null
          created_at?: string
          expires_at?: string | null
          id?: string
          layout_id?: string
          owner_id?: string | null
          review_notes?: string | null
          reviewer_id?: string | null
          source_deck?: string | null
          submitted_at?: string | null
          tags?: NonNullable<Json>
          thumbnail_url?: string | null
          title?: string | null
          updated_at?: string
          variant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "slide_modules_brand_mode_id_fkey"
            columns: ["brand_mode_id"]
            isOneToOne: false
            referencedRelation: "brand_modes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "slide_modules_layout_id_fkey"
            columns: ["layout_id"]
            isOneToOne: false
            referencedRelation: "layout_frameworks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "slide_modules_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "module_variants"
            referencedColumns: ["id"]
          },
        ]
      }
      slide_translations: {
        Row: {
          created_at: string
          engine: string
          error: string | null
          id: string
          job_ref: string | null
          slide_id: string
          source_hash: string | null
          status: string
          target_lang: string
          translated_content: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          engine?: string
          error?: string | null
          id?: string
          job_ref?: string | null
          slide_id: string
          source_hash?: string | null
          status?: string
          target_lang: string
          translated_content?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          created_at?: string
          engine?: string
          error?: string | null
          id?: string
          job_ref?: string | null
          slide_id?: string
          source_hash?: string | null
          status?: string
          target_lang?: string
          translated_content?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "slide_translations_slide_id_fkey"
            columns: ["slide_id"]
            isOneToOne: false
            referencedRelation: "deck_slides"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "slide_translations_target_lang_fkey"
            columns: ["target_lang"]
            isOneToOne: false
            referencedRelation: "languages"
            referencedColumns: ["id"]
          },
        ]
      }
      social_asset_defaults: {
        Row: {
          created_at: string
          edit_key: string
          id: string
          patch: NonNullable<Json>
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          edit_key: string
          id?: string
          patch?: NonNullable<Json>
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          edit_key?: string
          id?: string
          patch?: NonNullable<Json>
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      social_asset_edits: {
        Row: {
          created_at: string
          edit_key: string
          id: string
          patch: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          edit_key: string
          id?: string
          patch?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          edit_key?: string
          id?: string
          patch?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      style_expansion_candidates: {
        Row: {
          audience: string | null
          created_at: string
          evidence: NonNullable<Json>
          id: string
          objective: string | null
          observations: number
          profile_key: string
          recipe_id: string | null
          review_note: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          style_codes: string[]
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          audience?: string | null
          created_at?: string
          evidence?: NonNullable<Json>
          id?: string
          objective?: string | null
          observations?: number
          profile_key: string
          recipe_id?: string | null
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          style_codes?: string[]
          title: string
          updated_at?: string
        }
        Update: {
          audience?: string | null
          created_at?: string
          evidence?: NonNullable<Json>
          id?: string
          objective?: string | null
          observations?: number
          profile_key?: string
          recipe_id?: string | null
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          style_codes?: string[]
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      style_learning_prefs: {
        Row: {
          ignore_before: string | null
          learning_enabled: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ignore_before?: string | null
          learning_enabled?: boolean
          updated_at?: string
          user_id?: string
        }
        Update: {
          ignore_before?: string | null
          learning_enabled?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      style_reco_events: {
        Row: {
          brief: NonNullable<Json>
          created_at: string
          deck_id: string | null
          id: string
          learnable: boolean
          polarity: number
          profile_key: string
          rank_shown: number | null
          recommended_codes: string[]
          signal: string
          style_code: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          brief?: NonNullable<Json>
          created_at?: string
          deck_id?: string | null
          id?: string
          learnable?: boolean
          polarity?: number
          profile_key?: string
          rank_shown?: number | null
          recommended_codes?: string[]
          signal: string
          style_code?: string | null
          user_id?: string
        }
        Update: {
          brief?: NonNullable<Json>
          created_at?: string
          deck_id?: string | null
          id?: string
          learnable?: boolean
          polarity?: number
          profile_key?: string
          rank_shown?: number | null
          recommended_codes?: string[]
          signal?: string
          style_code?: string | null
          user_id?: string
        }
        Relationships: []
      }
      surface_versions: {
        Row: {
          created_at: string
          id: string
          label: string | null
          owner_id: string
          snapshot: NonNullable<Json>
          surface_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          label?: string | null
          owner_id: string
          snapshot: NonNullable<Json>
          surface_id: string
        }
        Update: {
          created_at?: string
          id?: string
          label?: string | null
          owner_id?: string
          snapshot?: NonNullable<Json>
          surface_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "surface_versions_surface_id_fkey"
            columns: ["surface_id"]
            isOneToOne: false
            referencedRelation: "surfaces"
            referencedColumns: ["id"]
          },
        ]
      }
      surfaces: {
        Row: {
          archetype_id: string | null
          brand_mode_id: string | null
          context: NonNullable<Json>
          created_at: string
          format: string
          id: string
          is_template: boolean
          kind: Database["public"]["Enums"]["surface_kind"]
          meta: NonNullable<Json>
          modules: NonNullable<Json>
          owner_id: string
          source_deck_id: string | null
          sub_company: string | null
          thumbnail_url: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          archetype_id?: string | null
          brand_mode_id?: string | null
          context?: NonNullable<Json>
          created_at?: string
          format: string
          id?: string
          is_template?: boolean
          kind: Database["public"]["Enums"]["surface_kind"]
          meta?: NonNullable<Json>
          modules?: NonNullable<Json>
          owner_id: string
          source_deck_id?: string | null
          sub_company?: string | null
          thumbnail_url?: string | null
          title?: string
          updated_at?: string
        }
        Update: {
          archetype_id?: string | null
          brand_mode_id?: string | null
          context?: NonNullable<Json>
          created_at?: string
          format?: string
          id?: string
          is_template?: boolean
          kind?: Database["public"]["Enums"]["surface_kind"]
          meta?: NonNullable<Json>
          modules?: NonNullable<Json>
          owner_id?: string
          source_deck_id?: string | null
          sub_company?: string | null
          thumbnail_url?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      team_access_attempts: {
        Row: {
          client_key: string
          created_at: string
          id: string
          succeeded: boolean
        }
        ComputedFields: never
        Insert: {
          client_key: string
          created_at?: string
          id?: string
          succeeded?: boolean
        }
        Update: {
          client_key?: string
          created_at?: string
          id?: string
          succeeded?: boolean
        }
        Relationships: []
      }
      template_background_overrides: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          image_priority: string
          image_url: string | null
          intensity: number
          note: string
          scene: string
          scene_swap: string | null
          skin_code: string
          tint: string | null
          tint_strength: number
          updated_at: string
          video_poster_url: string | null
          video_url: string | null
          video_variant: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          image_priority?: string
          image_url?: string | null
          intensity?: number
          note?: string
          scene: string
          scene_swap?: string | null
          skin_code: string
          tint?: string | null
          tint_strength?: number
          updated_at?: string
          video_poster_url?: string | null
          video_url?: string | null
          video_variant?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          image_priority?: string
          image_url?: string | null
          intensity?: number
          note?: string
          scene?: string
          scene_swap?: string | null
          skin_code?: string
          tint?: string | null
          tint_strength?: number
          updated_at?: string
          video_poster_url?: string | null
          video_url?: string | null
          video_variant?: string | null
        }
        Relationships: []
      }
      template_intakes: {
        Row: {
          approvals: NonNullable<Json>
          assets: NonNullable<Json>
          base_skin_code: string
          brief: string
          code: string
          created_at: string
          created_by: string | null
          id: string
          mode_intent: string
          name: string
          stage: string
          template_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approvals?: NonNullable<Json>
          assets?: NonNullable<Json>
          base_skin_code?: string
          brief?: string
          code: string
          created_at?: string
          created_by?: string | null
          id?: string
          mode_intent?: string
          name?: string
          stage?: string
          template_id?: string | null
          updated_at?: string
        }
        Update: {
          approvals?: NonNullable<Json>
          assets?: NonNullable<Json>
          base_skin_code?: string
          brief?: string
          code?: string
          created_at?: string
          created_by?: string | null
          id?: string
          mode_intent?: string
          name?: string
          stage?: string
          template_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "template_intakes_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "custom_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      usage_events: {
        Row: {
          created_at: string
          deck_id: string | null
          division_id: string | null
          duration_ms: number | null
          event_category: string
          event_type: string
          id: string
          module_family: string | null
          props: NonNullable<Json>
          session_id: string | null
          slide_id: string | null
          surface: string | null
          user_agent: string | null
          user_id: string | null
          value: number | null
          variant_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deck_id?: string | null
          division_id?: string | null
          duration_ms?: number | null
          event_category: string
          event_type: string
          id?: string
          module_family?: string | null
          props?: NonNullable<Json>
          session_id?: string | null
          slide_id?: string | null
          surface?: string | null
          user_agent?: string | null
          user_id?: string | null
          value?: number | null
          variant_id?: string | null
        }
        Update: {
          created_at?: string
          deck_id?: string | null
          division_id?: string | null
          duration_ms?: number | null
          event_category?: string
          event_type?: string
          id?: string
          module_family?: string | null
          props?: NonNullable<Json>
          session_id?: string | null
          slide_id?: string | null
          surface?: string | null
          user_agent?: string | null
          user_id?: string | null
          value?: number | null
          variant_id?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      vendor_handoff_downloads: {
        Row: {
          created_at: string
          file_label: string | null
          handoff_id: string
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          file_label?: string | null
          handoff_id: string
          id?: string
        }
        Update: {
          created_at?: string
          file_label?: string | null
          handoff_id?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vendor_handoff_downloads_handoff_id_fkey"
            columns: ["handoff_id"]
            isOneToOne: false
            referencedRelation: "vendor_handoffs"
            referencedColumns: ["id"]
          },
        ]
      }
      vendor_handoffs: {
        Row: {
          contact: string | null
          created_at: string
          created_by: string | null
          deadline: string | null
          download_count: number
          expires_at: string
          files: NonNullable<Json>
          id: string
          job_name: string
          last_downloaded_at: string | null
          notes: string | null
          pack_version: string | null
          revoked: boolean
          token: string
          vendor_email: string | null
          vendor_name: string
        }
        ComputedFields: never
        Insert: {
          contact?: string | null
          created_at?: string
          created_by?: string | null
          deadline?: string | null
          download_count?: number
          expires_at?: string
          files?: NonNullable<Json>
          id?: string
          job_name: string
          last_downloaded_at?: string | null
          notes?: string | null
          pack_version?: string | null
          revoked?: boolean
          token?: string
          vendor_email?: string | null
          vendor_name: string
        }
        Update: {
          contact?: string | null
          created_at?: string
          created_by?: string | null
          deadline?: string | null
          download_count?: number
          expires_at?: string
          files?: NonNullable<Json>
          id?: string
          job_name?: string
          last_downloaded_at?: string | null
          notes?: string | null
          pack_version?: string | null
          revoked?: boolean
          token?: string
          vendor_email?: string | null
          vendor_name?: string
        }
        Relationships: []
      }
      venue_floors: {
        Row: {
          created_at: string
          floor_key: string
          h: number
          id: string
          labels: NonNullable<Json>
          marker: string
          off_plan_labels: string[]
          position: number
          shapes: NonNullable<Json>
          source_kind: string
          source_name: string | null
          splits: NonNullable<Json>
          title: string
          updated_at: string
          updated_by: string | null
          venue_id: string
          w: number
          wall_closures: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          floor_key: string
          h: number
          id?: string
          labels?: NonNullable<Json>
          marker?: string
          off_plan_labels?: string[]
          position?: number
          shapes?: NonNullable<Json>
          source_kind?: string
          source_name?: string | null
          splits?: NonNullable<Json>
          title?: string
          updated_at?: string
          updated_by?: string | null
          venue_id: string
          w: number
          wall_closures?: NonNullable<Json>
        }
        Update: {
          created_at?: string
          floor_key?: string
          h?: number
          id?: string
          labels?: NonNullable<Json>
          marker?: string
          off_plan_labels?: string[]
          position?: number
          shapes?: NonNullable<Json>
          source_kind?: string
          source_name?: string | null
          splits?: NonNullable<Json>
          title?: string
          updated_at?: string
          updated_by?: string | null
          venue_id?: string
          w?: number
          wall_closures?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "venue_floors_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      venue_map_edits: {
        Row: {
          created_at: string
          edits: NonNullable<Json>
          floor_id: string
          id: string
          updated_at: string
          updated_by: string | null
          venue_slug: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          edits?: NonNullable<Json>
          floor_id: string
          id?: string
          updated_at?: string
          updated_by?: string | null
          venue_slug: string
        }
        Update: {
          created_at?: string
          edits?: NonNullable<Json>
          floor_id?: string
          id?: string
          updated_at?: string
          updated_by?: string | null
          venue_slug?: string
        }
        Relationships: []
      }
      venue_pins: {
        Row: {
          asset_id: string
          confirmed: boolean
          confirmed_at: string | null
          confirmed_by: string | null
          created_at: string
          created_by: string | null
          face: string | null
          floor: string
          id: string
          note: string
          updated_at: string
          venue_slug: string
          x: number
          y: number
        }
        ComputedFields: never
        Insert: {
          asset_id: string
          confirmed?: boolean
          confirmed_at?: string | null
          confirmed_by?: string | null
          created_at?: string
          created_by?: string | null
          face?: string | null
          floor: string
          id?: string
          note?: string
          updated_at?: string
          venue_slug: string
          x: number
          y: number
        }
        Update: {
          asset_id?: string
          confirmed?: boolean
          confirmed_at?: string | null
          confirmed_by?: string | null
          created_at?: string
          created_by?: string | null
          face?: string | null
          floor?: string
          id?: string
          note?: string
          updated_at?: string
          venue_slug?: string
          x?: number
          y?: number
        }
        Relationships: []
      }
      venue_plans: {
        Row: {
          caveat: string
          city: string
          created_at: string
          created_by: string | null
          dates_label: string
          event_id: string
          floors: NonNullable<Json>
          id: string
          name: string
          producer: string
          slug: string
          survey_date: string | null
          survey_source: string
          surveyed: boolean
          updated_at: string
          venue: string
        }
        ComputedFields: never
        Insert: {
          caveat?: string
          city?: string
          created_at?: string
          created_by?: string | null
          dates_label?: string
          event_id?: string
          floors?: NonNullable<Json>
          id?: string
          name: string
          producer?: string
          slug: string
          survey_date?: string | null
          survey_source?: string
          surveyed?: boolean
          updated_at?: string
          venue?: string
        }
        Update: {
          caveat?: string
          city?: string
          created_at?: string
          created_by?: string | null
          dates_label?: string
          event_id?: string
          floors?: NonNullable<Json>
          id?: string
          name?: string
          producer?: string
          slug?: string
          survey_date?: string | null
          survey_source?: string
          surveyed?: boolean
          updated_at?: string
          venue?: string
        }
        Relationships: []
      }
      venue_sign_spots: {
        Row: {
          artboards: NonNullable<Json>
          artwork_name: string | null
          artwork_path: string | null
          created_at: string
          created_by: string | null
          floor_key: string | null
          h_in: number | null
          id: string
          kind: string
          label: string
          note: string | null
          photo_path: string | null
          position: number
          review: Json | null
          reviewed_at: string | null
          room: string | null
          sides: number
          submitted_event_id: string | null
          updated_at: string
          venue_id: string
          w_in: number | null
        }
        ComputedFields: never
        Insert: {
          artboards?: NonNullable<Json>
          artwork_name?: string | null
          artwork_path?: string | null
          created_at?: string
          created_by?: string | null
          floor_key?: string | null
          h_in?: number | null
          id?: string
          kind: string
          label: string
          note?: string | null
          photo_path?: string | null
          position?: number
          review?: Json | null
          reviewed_at?: string | null
          room?: string | null
          sides?: number
          submitted_event_id?: string | null
          updated_at?: string
          venue_id: string
          w_in?: number | null
        }
        Update: {
          artboards?: NonNullable<Json>
          artwork_name?: string | null
          artwork_path?: string | null
          created_at?: string
          created_by?: string | null
          floor_key?: string | null
          h_in?: number | null
          id?: string
          kind?: string
          label?: string
          note?: string | null
          photo_path?: string | null
          position?: number
          review?: Json | null
          reviewed_at?: string | null
          room?: string | null
          sides?: number
          submitted_event_id?: string | null
          updated_at?: string
          venue_id?: string
          w_in?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "venue_sign_spots_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      venues: {
        Row: {
          address: string
          city: string
          country: string
          created_at: string
          created_by: string | null
          id: string
          logo_path: string | null
          name: string
          slug: string
          source_note: string
          timezone: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string
          city?: string
          country?: string
          created_at?: string
          created_by?: string | null
          id?: string
          logo_path?: string | null
          name: string
          slug: string
          source_note?: string
          timezone?: string
          updated_at?: string
        }
        Update: {
          address?: string
          city?: string
          country?: string
          created_at?: string
          created_by?: string | null
          id?: string
          logo_path?: string | null
          name?: string
          slug?: string
          source_note?: string
          timezone?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      can_edit_signs: { Args: { _user_id: string }; Returns: boolean }
      can_edit_venue: { Args: { _user_id: string }; Returns: boolean }
      can_publish_event_assets: { Args: { _user_id: string }; Returns: boolean }
      canva_sync_stored_files: {
        Args: Record<PropertyKey, never>
        Returns: {
          created_at: string
          name: string
        }[]
      }
      display_names: {
        Args: { _ids: string[] }
        Returns: {
          display_name: string
          id: string
        }[]
      }
      element_v221_merge: { Args: { p: Json; t: Json }; Returns: Json }
      element_v221_people: {
        Args: { ids?: string[]; q?: string }
        Returns: {
          display_name: string
          id: string
        }[]
      }
      element_v221_store: {
        Args: {
          body?: Json
          max_rows?: number
          op: string
          p: string
          sort_desc?: boolean
          sort_field?: string
        }
        Returns: Json
      }
      get_london_head_revision: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      get_next_brand_kit_share: { Args: { _token: string }; Returns: Json }
      get_next_guide_photos: {
        Args: Record<PropertyKey, never>
        Returns: {
          event_id: string
          height: number
          id: string
          path: string
          room: string
          sign_kind: string
          thumb_path: string
          width: number
        }[]
      }
      get_shared_deck: { Args: { _token: string }; Returns: Json }
      get_shared_deck_locales: {
        Args: { _token: string }
        Returns: {
          ready: number
          target_lang: string
          total: number
        }[]
      }
      get_shared_deck_translations: {
        Args: { _lang: string; _token: string }
        Returns: Json
      }
      get_shared_print_asset: { Args: { _token: string }; Returns: Json }
      get_template_deck: { Args: { _deck_id: string }; Returns: Json }
      get_vendor_handoff: { Args: { _token: string }; Returns: Json }
      has_any_role: { Args: { _user_id: string }; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_brand_reviewer: { Args: { _user_id: string }; Returns: boolean }
      is_event_team: { Args: { _user_id: string }; Returns: boolean }
      is_valid_kit_share: { Args: { _token: string }; Returns: boolean }
      match_brand_chunks: {
        Args: {
          filter_division?: string
          filter_source_types?: string[]
          filter_source_weights?: Json
          match_count?: number
          query_embedding: string
        }
        Returns: {
          asset_id: string
          content: string
          division_id: string
          id: string
          similarity: number
          source_type: string
          tags: string[]
          weighted_similarity: number
        }[]
      }
      match_event_knowledge: {
        Args: {
          filter_city?: string
          filter_kind?: string
          match_count?: number
          query_embedding: string
        }
        Returns: {
          body: string
          city: string
          event_id: string
          facts: Json
          id: string
          kind: string
          panel_id: string
          similarity: number
          source: string
          template_family_id: string
          title: string
          venue: string
        }[]
      }
      record_share_view: {
        Args: {
          _max_slide: number
          _session_key: string
          _slides_viewed: number
          _token: string
        }
        Returns: undefined
      }
      record_vendor_download: {
        Args: { _label: string; _token: string }
        Returns: undefined
      }
      restore_module_catalogue_version: {
        Args: { _expected_revision: number; _id: number }
        Returns: undefined
      }
      style_expansion_scan: {
        Args: { _min_obs?: number }
        Returns: {
          evidence: Json
          observations: number
          profile_key: string
          style_codes: string[]
        }[]
      }
      style_profile_aggregate: {
        Args: { _profile_key: string }
        Returns: {
          raw: number
          samples: number
          style_code: string
        }[]
      }
      submit_partner_design: {
        Args: {
          _designer_email: string
          _designer_name: string
          _file_name: string
          _file_path: string
          _note: string
          _pack_version: string
          _title: string
          _token: string
        }
        Returns: string
      }
      v221_convert_native: {
        Args: { c: Json; ctx: Json; kind: string; rules: Json }
        Returns: Json
      }
      v221_map: { Args: { d: Json; r: Json }; Returns: Json }
      v221_nonempty: { Args: { v: Json }; Returns: boolean }
    }
    Enums: {
      app_role:
        | "admin"
        | "brand_reviewer"
        | "content_owner"
        | "sales"
        | "editor"
        | "viewer"
        | "brand_lead"
      knowledge_kind:
        | "fact"
        | "proof_point"
        | "case_study"
        | "policy"
        | "terminology"
        | "note"
      knowledge_visibility: "private" | "shared" | "global"
      module_save_kind: "populated" | "template"
      surface_kind: "brochure" | "onepager" | "social" | "email"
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
      app_role: [
        "admin",
        "brand_reviewer",
        "content_owner",
        "sales",
        "editor",
        "viewer",
        "brand_lead",
      ],
      knowledge_kind: [
        "fact",
        "proof_point",
        "case_study",
        "policy",
        "terminology",
        "note",
      ],
      knowledge_visibility: ["private", "shared", "global"],
      module_save_kind: ["populated", "template"],
      surface_kind: ["brochure", "onepager", "social", "email"],
    },
  },
} as const
