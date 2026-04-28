const MAX_RETRIES = 3;
const RETRY_DELAY = 500;

export async function withRetry(predictFn) {
  let lastError = 'Prediction failed. Please try again.';
  
  for (let i = 0; i < MAX_RETRIES; i++) {
    try {
      const response = await predictFn();
      return response;
    } catch (err) {
      if (i < MAX_RETRIES - 1) {
        await new Promise(resolve => setTimeout(resolve, RETRY_DELAY * (i + 1)));
      }
      
      if (err.response?.data?.detail) {
        lastError = err.response.data.detail;
      } else if (err.code === 'ECONNREFUSED' || err.message?.includes('Connection')) {
        lastError = 'Unable to connect to server. Please refresh the page.';
      } else {
        lastError = 'Prediction failed. Please try again.';
      }
    }
  }
  
  throw new Error(lastError);
}