export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          display_name: string | null;
          avatar_url: string | null;
          created_at: string;
        };
        Insert: {
          id: string;
          display_name?: string | null;
          avatar_url?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          display_name?: string | null;
          avatar_url?: string | null;
          created_at?: string;
        };
      };
      pets: {
        Row: {
          id: string;
          rescuer_id: string;
          name: string;
          species: string;
          breed: string | null;
          age: string | null;
          gender: string | null;
          location: string | null;
          description: string | null;
          photos: string[] | null;
          special_requirements: Json;
          status: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          rescuer_id: string;
          name: string;
          species: string;
          breed?: string | null;
          age?: string | null;
          gender?: string | null;
          location?: string | null;
          description?: string | null;
          photos?: string[] | null;
          special_requirements?: Json;
          status?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          rescuer_id?: string;
          name?: string;
          species?: string;
          breed?: string | null;
          age?: string | null;
          gender?: string | null;
          location?: string | null;
          description?: string | null;
          photos?: string[] | null;
          special_requirements?: Json;
          status?: string;
          created_at?: string;
        };
      };
      questionnaires: {
        Row: {
          id: string;
          pet_id: string;
          rescuer_id: string;
          questions: Json;
          created_at: string;
        };
        Insert: {
          id?: string;
          pet_id: string;
          rescuer_id: string;
          questions?: Json;
          created_at?: string;
        };
        Update: {
          id?: string;
          pet_id?: string;
          rescuer_id?: string;
          questions?: Json;
          created_at?: string;
        };
      };
      applications: {
        Row: {
          id: string;
          questionnaire_id: string;
          pet_id: string;
          applicant_id: string | null;
          contact_type: string | null;
          contact_value: string | null;
          answers: Json;
          category_scores: Json | null;
          total_score: number | null;
          hard_requirements_met: boolean;
          hard_fail_reasons: string[] | null;
          status: string;
          submitted_at: string;
        };
        Insert: {
          id?: string;
          questionnaire_id: string;
          pet_id: string;
          applicant_id?: string | null;
          contact_type?: string | null;
          contact_value?: string | null;
          answers: Json;
          category_scores?: Json | null;
          total_score?: number | null;
          hard_requirements_met?: boolean;
          hard_fail_reasons?: string[] | null;
          status?: string;
          submitted_at?: string;
        };
        Update: {
          id?: string;
          questionnaire_id?: string;
          pet_id?: string;
          applicant_id?: string | null;
          contact_type?: string | null;
          contact_value?: string | null;
          answers?: Json;
          category_scores?: Json | null;
          total_score?: number | null;
          hard_requirements_met?: boolean;
          hard_fail_reasons?: string[] | null;
          status?: string;
          submitted_at?: string;
        };
      };
      likes: {
        Row: {
          id: string;
          user_id: string;
          pet_id: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          pet_id: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          pet_id?: string;
          created_at?: string;
        };
      };
      matches: {
        Row: {
          id: string;
          pet_id: string;
          application_id: string;
          rescuer_id: string;
          adopter_id: string | null;
          adopter_contact: Json | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          pet_id: string;
          application_id: string;
          rescuer_id: string;
          adopter_id?: string | null;
          adopter_contact?: Json | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          pet_id?: string;
          application_id?: string;
          rescuer_id?: string;
          adopter_id?: string | null;
          adopter_contact?: Json | null;
          created_at?: string;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
  };
};

// Helper types for working with the database
export type Tables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Row"];
export type InsertTables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Insert"];
export type UpdateTables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Update"];

// Convenience types
export type Profile = Tables<"profiles">;
export type Pet = Tables<"pets">;
export type Questionnaire = Tables<"questionnaires">;
export type Application = Tables<"applications">;
export type Like = Tables<"likes">;
export type Match = Tables<"matches">;
