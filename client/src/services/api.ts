import axios, { type AxiosResponse } from 'axios';

const API_URL = 'http://localhost:8080';

/**
 * Define the Invoice type based on your backend's structure.
 * Modify fields as necessary.
 */
export interface Invoice {
  id?: number | string;
  customerName: string;
  amount: number;
  date: string;
  // Add more fields if needed
}

/**
 * Get all invoices
 */
export const getAllInvoices = async (): Promise<Invoice[]> => {
  try {
    const response: AxiosResponse<Invoice[]> = await axios.get(`${API_URL}/invoice`);
    return response.data;
  } catch (error) {
    handleAxiosError(error);
    return [];
  }
};

/**
 * Save an invoice
 */
export const saveInvoice = async (payload: Invoice): Promise<Invoice | null> => {
  try {
    const response: AxiosResponse<Invoice> = await axios.post(`${API_URL}/invoice`, payload);
    return response.data;
  } catch (error) {
    handleAxiosError(error);
    return null;
  }
};

/**
 * Delete an invoice by ID
 */
export const deleteInvoice = async (id: number | string): Promise<boolean> => {
  try {
    await axios.delete(`${API_URL}/invoice/${id}`);
    return true;
  } catch (error) {
    handleAxiosError(error);
    return false;
  }
};

/**
 * Centralized Axios error handler
 */
const handleAxiosError = (error: unknown): void => {
  if (axios.isAxiosError(error)) {
    console.error('Axios Error:', error.message);
    if (error.response) {
      console.error('Response Data:', error.response.data);
    }
  } else {
    console.error('Unknown Error:', error);
  }
};
