import axios from "axios";

const BASE_URL = "http://localhost:8080/events";

export const getEvents = () => axios.get(BASE_URL);

export const addEvent = (event) => axios.post(BASE_URL, event);

export const deleteEvent = (id) =>
  axios.delete(`${BASE_URL}/${id}`);

export const updateEvent = (id, event) =>
  axios.put(`${BASE_URL}/${id}`, event);

export const getSortedEvents = (field) =>
  axios.get(`${BASE_URL}/sort?field=${field}`);

export const getPagedEvents = (page, size) =>
  axios.get(`${BASE_URL}/page?page=${page}&size=${size}`);
