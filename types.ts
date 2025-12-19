export interface BankDetail {
  ifsc: string;
  micr: string;
  bankName: string;
  branchName: string;
  address: string;
  city: string;
  state: string;
  contact: string;
}

export interface SearchParams {
  bankName: string;
  branchName: string;
}

export enum SearchStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
  EMPTY = 'EMPTY'
}