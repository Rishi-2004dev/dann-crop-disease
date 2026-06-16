const BASE_URL = 'https://dann-crop-disease-api.onrender.com';

/**
 * Sends an image to the DANN crop disease API for prediction.
 * @param {File} file - The image file to predict (JPG/PNG).
 * @returns {Promise<Object>} The API response containing predictions and domain warning.
 */
export async function predictDisease(file) {
  const apiKey = import.meta.env.VITE_API_KEY;
  
  if (!apiKey) {
    throw new Error('API Key is missing. Please set VITE_API_KEY in your environment.');
  }

  const controller = new AbortController();
  // 90-second timeout
  const timeoutId = setTimeout(() => controller.abort(), 90000);

  const formData = new FormData();
  formData.append('file', file);

  try {
    const response = await fetch(`${BASE_URL}/predict`, {
      method: 'POST',
      headers: {
        'X-API-Key': apiKey,
      },
      body: formData,
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      let errorMsg = 'Something went wrong. Please try again.';
      try {
        const errorData = await response.json();
        if (errorData && typeof errorData.detail === 'string') {
          errorMsg = errorData.detail;
        }
      } catch (parseError) {
        // Content was not JSON or had an unexpected format
      }
      throw new Error(errorMsg);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    clearTimeout(timeoutId);
    
    if (error.name === 'AbortError') {
      throw new Error('Request timed out. The server took longer than 90 seconds to respond.');
    }
    
    // If it's an error we threw manually, bubble it up.
    // Otherwise, for network errors (e.g. Failed to fetch), map to the standard message.
    if (error.message && error.message !== 'Failed to fetch') {
      throw error;
    }
    
    throw new Error('Something went wrong. Please try again.');
  }
}

/**
 * Fetches the backend API health status.
 * @returns {Promise<Object>} Health check response.
 */
export async function checkHealth() {
  try {
    const response = await fetch(`${BASE_URL}/health`);
    if (!response.ok) {
      throw new Error('Health check failed.');
    }
    return await response.json();
  } catch (error) {
    throw new Error('Backend server is unreachable.');
  }
}

/**
 * Fetches the supported classes from the backend.
 * @returns {Promise<string[]>} List of class names.
 */
export async function getSupportedClasses() {
  try {
    const response = await fetch(`${BASE_URL}/classes`);
    if (!response.ok) {
      throw new Error('Failed to retrieve class list.');
    }
    const data = await response.json();
    return data.classes || [];
  } catch (error) {
    return [
      "maize_healthy",
      "maize_leaf_blight",
      "maize_leaf_spot",
      "tomato_healthy",
      "tomato_leaf_blight",
      "tomato_leaf_curl",
      "tomato_septoria"
    ]; // Fallback to known classes
  }
}
