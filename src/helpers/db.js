const srv_ = process.env.SERVER_URL || "http://localhost:3004";

/**
 * Generic GET request
 * @param {string} endpoint - API endpoint (e.g., "/rooms")
 * @returns {Promise<any>} - JSON response data
 */

export async function getData(endpoint) {
  try {
    const response = await fetch(`${srv_}${endpoint}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json"
      }
    });

    if (!response.ok) {
      const errorMessage = await response.text();
      throw new Error(`Error: ${response.status} - ${errorMessage}`);
    }

    return await response.json();
  } catch (error) {
    console.error("GET Error:", error);
    return null;
  }
}

/**
 * Generic POST request (Create)
 * @param {string} endpoint - API endpoint (e.g., "/rooms")
 * @param {object} data - Data to be sent
 * @returns {Promise<any>} - JSON response data
 */
export async function createData(endpoint, data) {
  try {
    const response = await fetch(`${srv_}${endpoint}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    }); 

    if (!response.ok) {
      const errorMessage = await response.text();
      throw new Error(`Error: ${response.status} - ${errorMessage}`);
    }

    return await response.json();
  } catch (error) {
    console.error("POST Error:", error);
    return null;
  }
}


/**
 * Generic PUT request (Update)
 * @param {string} endpoint - API endpoint with ID (e.g., "/rooms/:id")
 * @param {object} data - Data to update
 * @returns {Promise<any>} - JSON response data
 */
export async function updateData(endpoint, data) {
  try {
    const response = await fetch(`${srv_}${endpoint}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    if (!response.ok) {
      const errorMessage = await response.text();
      throw new Error(`Error: ${response.status} - ${errorMessage}`);
    }

    return await response.json();
  } catch (error) {
    console.error("PUT Error:", error);
    return null;
  }
}

/**
 * Generic DELETE request
 * @param {string} endpoint - API endpoint with ID (e.g., "/rooms/:id")
 * @returns {Promise<any>} - JSON response data
 */
export async function deleteData(endpoint) {
  try {
    const response = await fetch(`${srv_}${endpoint}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json"
      }
    });

    if (!response.ok) {
      const errorMessage = await response.text();
      throw new Error(`Error: ${response.status} - ${errorMessage}`);
    }

    return await response.json();
  } catch (error) {
    console.error("DELETE Error:", error);
    return null;
  }
}