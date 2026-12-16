export type AppType = 'terminal' | 'notepad' | 'calculator' | 'about' | 'browser' | 'gallery';

export interface WindowState {
  id: string;
  app: AppType;
  title: string;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
  minimized: boolean;
  maximized: boolean;
}
