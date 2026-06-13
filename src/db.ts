import Dexie, { Table } from 'dexie';

export interface Entry {
  id?: number;
  date: string;
  amount: number;
  vendor: string;
}

export class MyDatabase extends Dexie {
  entries!: Table<Entry>;
  constructor() {
    super('SocietyDatabase');
    this.version(1).stores({ entries: '++id, date, amount, vendor' });
  }
}

export const db = new MyDatabase();
