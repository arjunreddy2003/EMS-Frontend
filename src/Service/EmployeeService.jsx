import axios from "axios";
const REST_API_URL = "https://ems-backend-production-e39c.up.railway.app/api/employee";
export const listEmployees = () => axios.get(REST_API_URL);
export const createEmployee = (employee) => axios.post(REST_API_URL, employee);
export const getEmployeeById = (employeeId) => axios.get(REST_API_URL + '/' + employeeId);
export const updateEmployee = (employeeId, employee) => axios.put(REST_API_URL + '/' + employeeId, employee);
export const deleteEmployee = (employeeId) => axios.delete(REST_API_URL + '/' + employeeId);
