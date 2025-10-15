import http from 'k6/http';
import { check, sleep } from 'k6';
import papaparse from 'https://jslib.k6.io/papaparse/5.1.1/index.js';
import { SharedArray } from 'k6/data';

// ======================
// Configuración de la prueba
// ======================
export let options = {
  vus: 20,               // usuarios virtuales
  duration: '30s',       // duración total de la prueba
  thresholds: {
    http_req_duration: ['p(95)<1500'],   // el 95% de las peticiones deben ser < 1.5s
    http_req_failed: ['rate<0.03'],      // tasa de error < 3%
  },
};

// ======================
// Lectura del CSV
// ======================
const csvData = new SharedArray('usuarios', function () {
  const f = open('./data/users.csv');
  return papaparse.parse(f, { header: true }).data;
});

// ======================
// Escenario de prueba
// ======================
export default function () {
  const user = csvData[Math.floor(Math.random() * csvData.length)];

  const url = 'https://fakestoreapi.com/auth/login';
  const payload = JSON.stringify({
    username: user.user,
    password: user.passwd,
  });

  const params = {
    headers: { 'Content-Type': 'application/json' },
  };

  const res = http.post(url, payload, params);

  check(res, {
    'status 200 OK': (r) => r.status === 200,
    'respuesta contiene token': (r) => r.json('token') !== undefined,
  });

  sleep(1);

}
