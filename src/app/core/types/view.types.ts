export type TOffestCoords = {
  x: string;
  y: string;
};

export type TStepPayload<T = any> = {
  previousStep: T;
  currentStep: T;
};
