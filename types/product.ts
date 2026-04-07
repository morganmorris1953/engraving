export type Overlay = {
  text: string;
  x: number;
  y: number;
  fontSize?: number;
  fontWeight?: string;
  color?: string;
  rotation?: number;
  fontFamily?: string;
  alignment?: string;

  // NEW
  boxWidth?: number;
  boxHeight?: number;
};

export type EngravingLayout = {
  text?: string;
  x?: number;
  y?: number;
  fontSize?: number;
  color?: string;
  rotation?: number;
  fontFamily?: string;
  alignment?: string;

  // NEW (box controls)
  boxWidth?: number;
  boxHeight?: number;
};

export type Product = {
  _id: string;
  title: string;
  cloudinaryId: string;
  basePrice?: number;
  engravingLayout?: EngravingLayout;
  overlays?: Overlay[];
};
