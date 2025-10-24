import axios from 'axios';

// URL di base della tua API Django
const BASE_URL = 'https://www.k-o-r-35.it';

export default axios.create({
  baseURL: BASE_URL,
});