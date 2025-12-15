export interface FormatResponse {
  html: string;
  error?: string;
}

export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

export interface PreviewProps {
  content: string;
  loadingState: LoadingState;
}

export interface EditorProps {
  value: string;
  onChange: (value: string) => void;
  onGenerate: () => void;
  loadingState: LoadingState;
}
