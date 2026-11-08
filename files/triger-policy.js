const urls = [
  'https://www.google.com',
  'https://www.youtube.com',
  'https://www.tiktok.com',
  'https://openai.com',
  'https://telegram.org'
];

const timestamp = Date.now();
const requestUrls = urls.map((url) => {
  const separator = url.includes('?') ? '&' : '?';
  return url + separator + 't=' + timestamp;
});

const completed = new Array(requestUrls.length).fill(false);
let finished = false;

const finish = () => {
  if (finished) return;
  finished = true;
  clearTimeout(timeoutId);
  $done();
};

const timeoutId = setTimeout(() => {
  requestUrls.forEach((url, index) => {
    if (!completed[index]) {
      completed[index] = true;
      console.log(url + ' - Error: Timeout');
    }
  });
  finish();
}, 10000);

requestUrls.forEach((url, index) => {
  $httpClient.head(url, (error, response) => {
    if (completed[index] || finished) return;
    completed[index] = true;

    if (error) {
      const message = error.message || String(error);
      console.log(url + ' - Error: ' + message);
    } else if (!response) {
      console.log(url + ' - Error: No response');
    } else {
      const statusCode = Number(response.statusCode);
      if (!Number.isFinite(statusCode) || statusCode < 100) {
        console.log(url + ' - Error: No valid HTTP status');
      } else if (statusCode >= 400) {
        console.log(url + ' - Error: HTTP ' + statusCode);
      } else {
        console.log(url + ' - Success');
      }
    }

    if (completed.every(Boolean)) finish();
  });
});
