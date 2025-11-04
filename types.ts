
export enum Sender {
  User = 'user',
  Tutor = 'tutor',
}

export interface Message {
  id: string;
  sender: Sender;
  text: string;
  imagePreview?: string;
}
