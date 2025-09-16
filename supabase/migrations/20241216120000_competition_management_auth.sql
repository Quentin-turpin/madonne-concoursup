-- Competition Management System Database Schema
-- Migration: Authentication and User Management Module

-- 1. Types and Enums
CREATE TYPE public.user_role AS ENUM ('admin', 'jury_member', 'candidate');
CREATE TYPE public.competition_type AS ENUM ('public', 'private');
CREATE TYPE public.competition_status AS ENUM ('draft', 'active', 'completed', 'archived');
CREATE TYPE public.module_type AS ENUM ('qcm', 'open_question', 'rp_scenario', 'image_analysis', 'file_upload');
CREATE TYPE public.candidate_status AS ENUM ('registered', 'in_progress', 'completed', 'evaluated');

-- 2. Core User Management
CREATE TABLE public.user_profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL UNIQUE,
    full_name TEXT NOT NULL,
    role public.user_role DEFAULT 'candidate'::public.user_role,
    discord_username TEXT,
    rp_character_name TEXT,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- 3. Competition Management
CREATE TABLE public.competitions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    description TEXT,
    competition_type public.competition_type DEFAULT 'public'::public.competition_type,
    status public.competition_status DEFAULT 'draft'::public.competition_status,
    created_by UUID REFERENCES public.user_profiles(id) ON DELETE SET NULL,
    logo_url TEXT,
    start_date TIMESTAMPTZ,
    end_date TIMESTAMPTZ,
    is_recurring BOOLEAN DEFAULT false,
    recurring_interval TEXT, -- e.g., 'monthly', 'weekly'
    access_link TEXT UNIQUE, -- For private competitions
    max_participants INTEGER,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- 4. Assessment Modules
CREATE TABLE public.assessment_modules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    competition_id UUID REFERENCES public.competitions(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    module_type public.module_type NOT NULL,
    description TEXT,
    max_score INTEGER DEFAULT 100,
    time_limit_minutes INTEGER,
    order_position INTEGER NOT NULL,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- 5. Module Questions
CREATE TABLE public.module_questions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    module_id UUID REFERENCES public.assessment_modules(id) ON DELETE CASCADE,
    question_text TEXT NOT NULL,
    question_order INTEGER NOT NULL,
    points INTEGER DEFAULT 10,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- 6. QCM Options
CREATE TABLE public.qcm_options (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    question_id UUID REFERENCES public.module_questions(id) ON DELETE CASCADE,
    option_text TEXT NOT NULL,
    is_correct BOOLEAN DEFAULT false,
    option_order INTEGER NOT NULL
);

-- 7. Competition Candidates
CREATE TABLE public.competition_candidates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    competition_id UUID REFERENCES public.competitions(id) ON DELETE CASCADE,
    candidate_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE,
    candidate_identifier TEXT NOT NULL, -- Generated unique ID for private competitions
    temporary_password TEXT, -- For private competitions
    status public.candidate_status DEFAULT 'registered'::public.candidate_status,
    invitation_sent_at TIMESTAMPTZ,
    started_at TIMESTAMPTZ,
    completed_at TIMESTAMPTZ,
    total_score INTEGER DEFAULT 0,
    final_grade DECIMAL(5,2),
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(competition_id, candidate_id)
);

-- 8. Candidate Responses
CREATE TABLE public.candidate_responses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    candidate_competition_id UUID REFERENCES public.competition_candidates(id) ON DELETE CASCADE,
    question_id UUID REFERENCES public.module_questions(id) ON DELETE CASCADE,
    response_text TEXT,
    selected_option_id UUID REFERENCES public.qcm_options(id) ON DELETE SET NULL,
    file_attachments JSONB DEFAULT '[]'::jsonb, -- Array of file URLs
    score INTEGER DEFAULT 0,
    jury_feedback TEXT,
    is_evaluated BOOLEAN DEFAULT false,
    submitted_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    evaluated_at TIMESTAMPTZ,
    evaluated_by UUID REFERENCES public.user_profiles(id) ON DELETE SET NULL,
    UNIQUE(candidate_competition_id, question_id)
);

-- 9. Competition Statistics
CREATE TABLE public.competition_statistics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    competition_id UUID REFERENCES public.competitions(id) ON DELETE CASCADE,
    total_candidates INTEGER DEFAULT 0,
    completed_candidates INTEGER DEFAULT 0,
    average_score DECIMAL(5,2) DEFAULT 0,
    pass_rate DECIMAL(5,2) DEFAULT 0,
    calculated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- 10. Essential Indexes
CREATE INDEX idx_user_profiles_email ON public.user_profiles(email);
CREATE INDEX idx_user_profiles_role ON public.user_profiles(role);
CREATE INDEX idx_competitions_status ON public.competitions(status);
CREATE INDEX idx_competitions_type ON public.competitions(competition_type);
CREATE INDEX idx_competitions_created_by ON public.competitions(created_by);
CREATE INDEX idx_assessment_modules_competition_id ON public.assessment_modules(competition_id);
CREATE INDEX idx_module_questions_module_id ON public.module_questions(module_id);
CREATE INDEX idx_competition_candidates_competition_id ON public.competition_candidates(competition_id);
CREATE INDEX idx_competition_candidates_candidate_id ON public.competition_candidates(candidate_id);
CREATE INDEX idx_candidate_responses_candidate_competition_id ON public.candidate_responses(candidate_competition_id);

-- 11. Enable Row Level Security
ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.competitions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assessment_modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.module_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.qcm_options ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.competition_candidates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.candidate_responses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.competition_statistics ENABLE ROW LEVEL SECURITY;

-- 12. Helper Functions for RLS
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
AS $$
SELECT EXISTS (
    SELECT 1 FROM public.user_profiles up
    WHERE up.id = auth.uid() AND up.role = 'admin'::public.user_role
)
$$;

CREATE OR REPLACE FUNCTION public.is_competition_creator(competition_uuid UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
AS $$
SELECT EXISTS (
    SELECT 1 FROM public.competitions c
    WHERE c.id = competition_uuid AND c.created_by = auth.uid()
)
$$;

CREATE OR REPLACE FUNCTION public.is_jury_member()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
AS $$
SELECT EXISTS (
    SELECT 1 FROM public.user_profiles up
    WHERE up.id = auth.uid() AND up.role = 'jury_member'::public.user_role
)
$$;

CREATE OR REPLACE FUNCTION public.is_competition_candidate(competition_uuid UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
AS $$
SELECT EXISTS (
    SELECT 1 FROM public.competition_candidates cc
    WHERE cc.competition_id = competition_uuid AND cc.candidate_id = auth.uid()
)
$$;

CREATE OR REPLACE FUNCTION public.can_access_competition(competition_uuid UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
AS $$
SELECT (
    public.is_admin() OR
    public.is_competition_creator(competition_uuid) OR
    public.is_competition_candidate(competition_uuid)
)
$$;

-- 13. RLS Policies
-- User Profiles: Users can view and update their own profile, admins can see all
CREATE POLICY "users_own_profile"
ON public.user_profiles
FOR ALL
TO authenticated
USING (auth.uid() = id OR public.is_admin())
WITH CHECK (auth.uid() = id OR public.is_admin());

-- Competitions: Public competitions visible to all, private competitions need access
CREATE POLICY "public_competitions_readable"
ON public.competitions
FOR SELECT
TO public
USING (competition_type = 'public'::public.competition_type AND status = 'active'::public.competition_status);

CREATE POLICY "authenticated_competition_access"
ON public.competitions
FOR ALL
TO authenticated
USING (public.can_access_competition(id) OR public.is_admin())
WITH CHECK (public.is_admin() OR created_by = auth.uid());

-- Assessment modules: Accessible to competition participants and creators
CREATE POLICY "module_access_control"
ON public.assessment_modules
FOR SELECT
TO authenticated
USING (public.can_access_competition(competition_id));

CREATE POLICY "admin_module_management"
ON public.assessment_modules
FOR ALL
TO authenticated
USING (public.is_admin() OR public.is_competition_creator(competition_id))
WITH CHECK (public.is_admin() OR public.is_competition_creator(competition_id));

-- Questions: Same access as modules
CREATE POLICY "question_access_control"
ON public.module_questions
FOR SELECT
TO authenticated
USING (
    EXISTS (
        SELECT 1 FROM public.assessment_modules am
        WHERE am.id = module_id AND public.can_access_competition(am.competition_id)
    )
);

CREATE POLICY "admin_question_management"
ON public.module_questions
FOR ALL
TO authenticated
USING (
    EXISTS (
        SELECT 1 FROM public.assessment_modules am
        WHERE am.id = module_id AND (public.is_admin() OR public.is_competition_creator(am.competition_id))
    )
)
WITH CHECK (
    EXISTS (
        SELECT 1 FROM public.assessment_modules am
        WHERE am.id = module_id AND (public.is_admin() OR public.is_competition_creator(am.competition_id))
    )
);

-- QCM Options: Same access as questions
CREATE POLICY "qcm_options_access"
ON public.qcm_options
FOR SELECT
TO authenticated
USING (
    EXISTS (
        SELECT 1 FROM public.module_questions mq
        JOIN public.assessment_modules am ON am.id = mq.module_id
        WHERE mq.id = question_id AND public.can_access_competition(am.competition_id)
    )
);

-- Competition candidates: Users can see their own candidacy, admins see all
CREATE POLICY "candidate_own_access"
ON public.competition_candidates
FOR SELECT
TO authenticated
USING (candidate_id = auth.uid() OR public.is_admin() OR public.is_competition_creator(competition_id));

CREATE POLICY "admin_candidate_management"
ON public.competition_candidates
FOR ALL
TO authenticated
USING (public.is_admin() OR public.is_competition_creator(competition_id))
WITH CHECK (public.is_admin() OR public.is_competition_creator(competition_id));

-- Candidate responses: Users see their own, jury can see for evaluation
CREATE POLICY "response_access_control"
ON public.candidate_responses
FOR SELECT
TO authenticated
USING (
    EXISTS (
        SELECT 1 FROM public.competition_candidates cc
        WHERE cc.id = candidate_competition_id 
        AND (cc.candidate_id = auth.uid() OR public.is_admin() OR public.is_jury_member())
    )
);

CREATE POLICY "candidate_response_submission"
ON public.candidate_responses
FOR INSERT
TO authenticated
WITH CHECK (
    EXISTS (
        SELECT 1 FROM public.competition_candidates cc
        WHERE cc.id = candidate_competition_id AND cc.candidate_id = auth.uid()
    )
);

CREATE POLICY "candidate_response_update"
ON public.candidate_responses
FOR UPDATE
TO authenticated
USING (
    EXISTS (
        SELECT 1 FROM public.competition_candidates cc
        WHERE cc.id = candidate_competition_id 
        AND (cc.candidate_id = auth.uid() OR public.is_jury_member() OR public.is_admin())
    )
);

-- Statistics: Admins and competition creators only
CREATE POLICY "statistics_admin_access"
ON public.competition_statistics
FOR ALL
TO authenticated
USING (public.is_admin() OR public.is_competition_creator(competition_id))
WITH CHECK (public.is_admin() OR public.is_competition_creator(competition_id));

-- 14. Trigger Functions
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
SECURITY DEFINER
LANGUAGE plpgsql
AS $$
BEGIN
    INSERT INTO public.user_profiles (id, email, full_name, role)
    VALUES (
        NEW.id, 
        NEW.email, 
        COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
        COALESCE((NEW.raw_user_meta_data->>'role')::public.user_role, 'candidate'::public.user_role)
    );
    RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.update_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$;

-- 15. Triggers
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

CREATE TRIGGER update_user_profiles_updated_at
    BEFORE UPDATE ON public.user_profiles
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

CREATE TRIGGER update_competitions_updated_at
    BEFORE UPDATE ON public.competitions
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

-- 16. Mock Data
DO $$
DECLARE
    admin_uuid UUID := gen_random_uuid();
    jury_uuid UUID := gen_random_uuid();
    candidate1_uuid UUID := gen_random_uuid();
    candidate2_uuid UUID := gen_random_uuid();
    competition1_uuid UUID := gen_random_uuid();
    competition2_uuid UUID := gen_random_uuid();
    module1_uuid UUID := gen_random_uuid();
    module2_uuid UUID := gen_random_uuid();
    question1_uuid UUID := gen_random_uuid();
    question2_uuid UUID := gen_random_uuid();
BEGIN
    -- Create auth users with complete field structure
    INSERT INTO auth.users (
        id, instance_id, aud, role, email, encrypted_password, email_confirmed_at,
        created_at, updated_at, raw_user_meta_data, raw_app_meta_data,
        is_sso_user, is_anonymous, confirmation_token, confirmation_sent_at,
        recovery_token, recovery_sent_at, email_change_token_new, email_change,
        email_change_sent_at, email_change_token_current, email_change_confirm_status,
        reauthentication_token, reauthentication_sent_at, phone, phone_change,
        phone_change_token, phone_change_sent_at
    ) VALUES
        (admin_uuid, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
         'admin@admin', crypt('admin', gen_salt('bf', 10)), now(), now(), now(),
         '{"full_name": "Administrateur Principal", "role": "admin"}'::jsonb, 
         '{"provider": "email", "providers": ["email"]}'::jsonb,
         false, false, '', null, '', null, '', '', null, '', 0, '', null, null, '', '', null),
        (jury_uuid, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
         'jury@example.com', crypt('password123', gen_salt('bf', 10)), now(), now(), now(),
         '{"full_name": "Marie Dupont", "role": "jury_member"}'::jsonb, 
         '{"provider": "email", "providers": ["email"]}'::jsonb,
         false, false, '', null, '', null, '', '', null, '', 0, '', null, null, '', '', null),
        (candidate1_uuid, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
         'candidate1@example.com', crypt('password123', gen_salt('bf', 10)), now(), now(), now(),
         '{"full_name": "Pierre Martin", "role": "candidate"}'::jsonb, 
         '{"provider": "email", "providers": ["email"]}'::jsonb,
         false, false, '', null, '', null, '', '', null, '', 0, '', null, null, '', '', null),
        (candidate2_uuid, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
         'candidate2@example.com', crypt('password123', gen_salt('bf', 10)), now(), now(), now(),
         '{"full_name": "Sophie Laurent", "role": "candidate"}'::jsonb, 
         '{"provider": "email", "providers": ["email"]}'::jsonb,
         false, false, '', null, '', null, '', '', null, '', 0, '', null, null, '', '', null);

    -- Create sample competitions
    INSERT INTO public.competitions (id, title, description, competition_type, status, created_by, start_date, end_date) VALUES
        (competition1_uuid, 'Concours Police Nationale RP', 
         'Évaluation complète pour les candidats au poste d''officier de police dans l''environnement RP. Comprend des modules QCM, analyse de situations et évaluation pratique.',
         'public'::public.competition_type, 'active'::public.competition_status, admin_uuid,
         CURRENT_TIMESTAMP + INTERVAL '1 day', CURRENT_TIMESTAMP + INTERVAL '30 days'),
        (competition2_uuid, 'Test Médecin Urgentiste Privé',
         'Concours spécialisé pour les médecins urgentistes en RP. Focus sur la prise de décision rapide et les protocoles d''urgence.',
         'private'::public.competition_type, 'draft'::public.competition_status, admin_uuid,
         CURRENT_TIMESTAMP + INTERVAL '7 days', CURRENT_TIMESTAMP + INTERVAL '37 days');

    -- Create assessment modules
    INSERT INTO public.assessment_modules (id, competition_id, title, module_type, description, max_score, time_limit_minutes, order_position) VALUES
        (module1_uuid, competition1_uuid, 'QCM Réglementation', 'qcm'::public.module_type, 'Questions à choix multiples sur la réglementation policière', 100, 60, 1),
        (module2_uuid, competition1_uuid, 'Analyse de Situation', 'open_question'::public.module_type, 'Analyse de situations complexes en RP', 50, 90, 2);

    -- Create sample questions
    INSERT INTO public.module_questions (id, module_id, question_text, question_order, points) VALUES
        (question1_uuid, module1_uuid, 'Quelle est la procédure légale pour effectuer une arrestation en flagrant délit?', 1, 20),
        (question2_uuid, module2_uuid, 'Analysez cette situation: Un suspect fuit à pied dans une zone urbaine densément peuplée. Décrivez votre intervention.', 1, 50);

    -- Create QCM options
    INSERT INTO public.qcm_options (question_id, option_text, is_correct, option_order) VALUES
        (question1_uuid, 'Informer le suspect de ses droits immédiatement', true, 1),
        (question1_uuid, 'Procéder à l''arrestation sans avertissement', false, 2),
        (question1_uuid, 'Demander l''autorisation au commissariat', false, 3),
        (question1_uuid, 'Attendre les renforts avant toute action', false, 4);

    -- Register candidates to competitions
    INSERT INTO public.competition_candidates (competition_id, candidate_id, candidate_identifier, status) VALUES
        (competition1_uuid, candidate1_uuid, 'CAND-2024-001', 'registered'::public.candidate_status),
        (competition1_uuid, candidate2_uuid, 'CAND-2024-002', 'in_progress'::public.candidate_status);

    -- Create sample statistics
    INSERT INTO public.competition_statistics (competition_id, total_candidates, completed_candidates, average_score, pass_rate) VALUES
        (competition1_uuid, 2, 0, 0, 0);

EXCEPTION
    WHEN foreign_key_violation THEN
        RAISE NOTICE 'Foreign key error: %', SQLERRM;
    WHEN unique_violation THEN
        RAISE NOTICE 'Unique constraint error: %', SQLERRM;
    WHEN OTHERS THEN
        RAISE NOTICE 'Unexpected error: %', SQLERRM;
END $$;