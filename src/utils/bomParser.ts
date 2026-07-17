import * as XLSX from 'xlsx';
import { BOMItem } from '../types';

export const parseBOMExcel = async (file: File): Promise<BOMItem[]> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = e.target?.result;
        const workbook = XLSX.read(data, { type: 'binary' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const json = XLSX.utils.sheet_to_json(worksheet);

        const items: BOMItem[] = json.map((row: any, index: number) => {
          // Flexible mapping based on common column names or user-provided names
          return {
            id: crypto.randomUUID(),
            itemNo: String(row['Item No.'] || row['순번'] || index + 1),
            refDes: String(row['Reference Designator'] || row['RefDes'] || row['R1, C5, U2 등'] || ''),
            partNumber: String(row['Part Number'] || row['제조사 Part Number(MPN)'] || row['MPN'] || ''),
            internalPartNumber: String(row['Internal Part Number'] || row['사내 품번(선택)'] || ''),
            description: String(row['Description'] || row['부품 설명'] || ''),
            manufacturer: String(row['Manufacturer'] || row['제조사'] || ''),
            quantity: Number(row['Quantity'] || row['수량'] || 1),
            package: String(row['Package / Footprint'] || row['패키지'] || ''),
            remarks: String(row['Remarks'] || row['비고'] || ''),
          };
        });
        resolve(items);
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = (err) => reject(err);
    reader.readAsBinaryString(file);
  });
};
