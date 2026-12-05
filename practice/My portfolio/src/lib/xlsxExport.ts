import * as XLSX from 'xlsx';
import type { Inquiry } from './types';

export function exportInquiryToXlsx(inquiry: Inquiry): void {
  const worksheet = XLSX.utils.json_to_sheet([inquiry]);
  worksheet['!cols'] = [{ wch: 22 }, { wch: 30 }, { wch: 28 }, { wch: 16 }, { wch: 12 }, { wch: 80 }];
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Inquiries');
  XLSX.writeFile(workbook, `tamesh-inquiry-${new Date().toISOString().slice(0, 10)}.xlsx`);
}

export async function sendInquiryToSheetsWebhook(url: string | undefined, inquiry: Inquiry): Promise<void> {
  if (!url) return;
  try {
    await fetch(url, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify(inquiry),
    });
  } catch {
    /* webhook optional — fail silently */
  }
}
