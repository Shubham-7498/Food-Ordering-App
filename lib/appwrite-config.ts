// Appwrite Configuration
// Important: Update these values with your actual Appwrite project credentials

export const APPWRITE_CONFIG = {
  endpoint: 'https://cloud.appwrite.io/v1', // Your Appwrite endpoint
  projectId: 'YOUR_PROJECT_ID', // Replace with your actual Appwrite project ID
  databaseId: 'YOUR_DATABASE_ID', // Replace with your database ID (if using databases)
  userCollectionId: 'YOUR_USER_COLLECTION_ID', // Replace with your user collection ID (if using databases)
  
  // Note: Do not store sensitive information like API keys in client-side code
  // Use environment variables or secure configuration management for production
};

// Instructions to set up Appwrite:
// 1. Create an account at https://appwrite.io/
// 2. Create a new project
// 3. Copy your project ID and replace 'YOUR_PROJECT_ID' above
// 4. Add your app's domain/platform to the project settings
// 5. Enable the authentication methods you want to use (Email/Password, OAuth, etc.)
// 6. Update the endpoint if you're using a self-hosted Appwrite instance

export default APPWRITE_CONFIG;