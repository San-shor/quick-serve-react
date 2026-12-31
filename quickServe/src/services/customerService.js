import API_CONFIG from "../config/apiService";
import Cookies from 'js-cookie';

class CustomerService {
  constructor() {
    this.baseURL = API_CONFIG.baseURL;
  }

  getToken() {
    return Cookies.get('auth_token');
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const token = this.getToken();
    const config = {
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...options.headers,
      },
      ...options,
    };

    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Request failed');
      }

      return data;
    } catch (error) {
      console.error("API request failed:", error);
      throw error;
    }
  }

  async getAllCustomer() {
    return this.request(API_CONFIG.endpoints.customers.getAll, {
      method: "GET",
    });
  }

  async updateCustomer(id, customerData) {
    return this.request(API_CONFIG.endpoints.customers.updateCustomer(id), {
      method: "PATCH",
      body: JSON.stringify(customerData),
    });
  }

  async deleteCustomer(id) {
    return this.request(API_CONFIG.endpoints.customers.deleteCustomer(id), {
      method: "DELETE",
    });
  }
}

export default new CustomerService();
