// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

// Study Sessions
export interface StudySession extends CosmicObject {
  type: 'study-sessions';
  metadata: {
    student_name?: string;
    subject?: {
      key: string;
      value: string;
    };
    duration_minutes?: number;
    study_date?: string;
    focus_score?: number;
    topics_covered?: LearningTopic[];
    session_notes?: string;
  };
}

// AI Quizzes
export interface AIQuiz extends CosmicObject {
  type: 'ai-quizzes';
  metadata: {
    quiz_title?: string;
    subject?: {
      key: string;
      value: string;
    };
    difficulty_level?: {
      key: string;
      value: string;
    };
    questions_answers?: QuizQuestion[];
    related_topic?: LearningTopic;
    time_limit?: number;
    active?: boolean;
  };
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correct_answer: string;
  explanation: string;
}

// Learning Topics
export interface LearningTopic extends CosmicObject {
  type: 'learning-topics';
  metadata: {
    topic_name?: string;
    subject?: {
      key: string;
      value: string;
    };
    difficulty_level?: {
      key: string;
      value: string;
    };
    description?: string;
    explanation?: string;
    prerequisites?: LearningTopic[];
    key_concepts?: string[];
    practice_questions?: PracticeQuestion[];
  };
}

export interface PracticeQuestion {
  question: string;
  answer: string;
}

// Study Resources
export interface StudyResource extends CosmicObject {
  type: 'study-resources';
  metadata: {
    resource_title?: string;
    resource_type?: {
      key: string;
      value: string;
    };
    url?: string;
    related_topics?: LearningTopic[];
    description?: string;
    estimated_duration?: string;
    difficulty_level?: {
      key: string;
      value: string;
    };
    recommended?: boolean;
  };
}

// Parent Reports
export interface ParentReport extends CosmicObject {
  type: 'parent-reports';
  metadata: {
    student_name?: string;
    report_date?: string;
    report_type?: {
      key: string;
      value: string;
    };
    total_study_time?: number;
    quiz_performance?: any;
    app_activity?: any;
    study_sessions?: StudySession[];
    ai_recommendations?: string;
    improvement_areas?: string;
  };
}

// AI Tips
export interface AITip extends CosmicObject {
  type: 'ai-tips';
  metadata: {
    tip_title?: string;
    tip_category?: {
      key: string;
      value: string;
    };
    message?: string;
    target_subject?: {
      key: string;
      value: string;
    };
    trigger_condition?: {
      key: string;
      value: string;
    };
    active?: boolean;
  };
}

// App Settings
export interface AppSetting extends CosmicObject {
  type: 'app-settings';
  metadata: {
    setting_name?: string;
    setting_category?: {
      key: string;
      value: string;
    };
    description?: string;
    default_value?: string;
    possible_values?: string[];
    requires_master_password?: boolean;
    parent_only?: boolean;
  };
}

// Subject and difficulty type literals
export type Subject = 'math' | 'science' | 'english' | 'history' | 'geography' | 'programming';
export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced';
export type ResourceType = 'video' | 'article' | 'tutorial' | 'worksheet' | 'interactive';
export type TipCategory = 'motivation' | 'study_technique' | 'time_management' | 'focus' | 'progress';
export type SettingCategory = 'parental_control' | 'study_schedule' | 'blocked_apps' | 'notifications' | 'ai_settings';

// API response types
export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}

// Type guards
export function isStudySession(obj: CosmicObject): obj is StudySession {
  return obj.type === 'study-sessions';
}

export function isAIQuiz(obj: CosmicObject): obj is AIQuiz {
  return obj.type === 'ai-quizzes';
}

export function isLearningTopic(obj: CosmicObject): obj is LearningTopic {
  return obj.type === 'learning-topics';
}

export function isStudyResource(obj: CosmicObject): obj is StudyResource {
  return obj.type === 'study-resources';
}

export function isAITip(obj: CosmicObject): obj is AITip {
  return obj.type === 'ai-tips';
}

export function isAppSetting(obj: CosmicObject): obj is AppSetting {
  return obj.type === 'app-settings';
}