export type WidgetType = 'timeline' | 'ballot_simulation' | 'checklist' | 'none';

export interface TimelineStep {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'info' | 'completed';
  date?: string;
  link?: string;
}

export interface BallotStep {
  id: string;
  title: string;
  label: string;
  description: string;
  actionRequired: boolean;
}

export interface ChecklistItem {
  id: string;
  task: string;
  completed: boolean;
  dueDate?: string;
}

export interface WidgetData {
  type: WidgetType;
  timeline?: TimelineStep[];
  ballotSteps?: BallotStep[];
  checklist?: ChecklistItem[];
}

export interface Message {
  role: 'user' | 'model';
  content: string;
  widget?: WidgetData;
}
