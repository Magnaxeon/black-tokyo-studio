export interface FormData {
  name: string;
  phone: string;
  email: string;
  notes: string;
}

export interface BookingState {
  step: number;
  selectedDate: Date | undefined;
  selectedTime: string;
  selectedService: string;
  formData: FormData;
}

export type BookingAction =
  | { type: 'SET_STEP'; payload: number }
  | { type: 'SELECT_SERVICE'; payload: string }
  | { type: 'SELECT_DATE'; payload: Date | undefined }
  | { type: 'SELECT_TIME'; payload: string }
  | { type: 'UPDATE_FORM_DATA'; payload: Partial<FormData> }
  | { type: 'RESET' };

export const initialState: BookingState = {
  step: 1,
  selectedDate: undefined,
  selectedTime: "",
  selectedService: "",
  formData: {
    name: "",
    phone: "",
    email: "",
    notes: "",
  },
};

export function bookingReducer(state: BookingState, action: BookingAction): BookingState {
  switch (action.type) {
    case 'SET_STEP':
      return { ...state, step: action.payload };
    case 'SELECT_SERVICE':
      return { ...state, selectedService: action.payload };
    case 'SELECT_DATE':
      return { ...state, selectedDate: action.payload };
    case 'SELECT_TIME':
      return { ...state, selectedTime: action.payload };
    case 'UPDATE_FORM_DATA':
      return { ...state, formData: { ...state.formData, ...action.payload } };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}
