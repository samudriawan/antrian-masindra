import * as xlsx from 'xlsx';
import path from 'path';
import fs from 'fs';

const DB_DIR = path.join(process.cwd(), 'database');
const DB_FILE = path.join(DB_DIR, 'namelist.xlsx');

export interface Employee {
  Nomor?: number | string | null;
  Nama: string;
  Umur: number | string;
  Alamat: string;
}

const headers = ['Nomor', 'Nama', 'Umur', 'Alamat'];

function saveWorkbook(wb: xlsx.WorkBook) {
  const buffer = xlsx.write(wb, { type: 'buffer', bookType: 'xlsx' });
  fs.writeFileSync(DB_FILE, buffer);
}

export function initDB() {
  if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true });
  }

  if (!fs.existsSync(DB_FILE)) {
    const wb = xlsx.utils.book_new();
    const ws = xlsx.utils.json_to_sheet([], { header: headers });
    xlsx.utils.book_append_sheet(wb, ws, 'NameList');
    saveWorkbook(wb);
  }
}

function getWorkbook() {
  initDB();
  const fileBuffer = fs.readFileSync(DB_FILE);
  return xlsx.read(fileBuffer, { type: 'buffer' });
}

export function getNames(): Employee[] {
  const wb = getWorkbook();
  const ws = wb.Sheets['NameList'] || wb.Sheets[wb.SheetNames[0]];
  return xlsx.utils.sheet_to_json(ws, { defval: "" });
}

export function addName(employee: Omit<Employee, 'Nomor'> & { Nomor?: number | string | null }) {
  const names = getNames();
  
  const newEmployee: Employee = {
    Nomor: employee.Nomor || '',
    Nama: employee.Nama,
    Umur: employee.Umur,
    Alamat: employee.Alamat
  };
  names.push(newEmployee);

  const wb = xlsx.utils.book_new();
  const ws = xlsx.utils.json_to_sheet(names, { header: headers });
  xlsx.utils.book_append_sheet(wb, ws, 'NameList');
  saveWorkbook(wb);
  
  return newEmployee;
}

export function updateName(nama: string, updatedData: Partial<Employee>) {
  const names = getNames();
  const index = names.findIndex(n => String(n.Nama).toLowerCase() === String(nama).toLowerCase());
  
  if (index === -1) {
    throw new Error('Record not found');
  }

  names[index] = { ...names[index], ...updatedData };

  const wb = xlsx.utils.book_new();
  const ws = xlsx.utils.json_to_sheet(names, { header: headers });
  xlsx.utils.book_append_sheet(wb, ws, 'NameList');
  saveWorkbook(wb);

  return names[index];
}

export function deleteName(nama: string) {
  let names = getNames();
  const initialLength = names.length;
  names = names.filter(n => String(n.Nama).toLowerCase() !== String(nama).toLowerCase());

  if (names.length === initialLength) {
    throw new Error('Record not found');
  }

  const wb = xlsx.utils.book_new();
  const ws = xlsx.utils.json_to_sheet(names, { header: headers });
  xlsx.utils.book_append_sheet(wb, ws, 'NameList');
  saveWorkbook(wb);

  return true;
}
