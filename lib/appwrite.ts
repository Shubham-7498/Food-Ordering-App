import { Client, Account, ID, OAuthProvider } from 'appwrite';
import { APPWRITE_CONFIG } from './appwrite-config';

// Appwrite configuration
const client = new Client();

client
  .setEndpoint(APPWRITE_CONFIG.endpoint)
  .setProject(APPWRITE_CONFIG.projectId);

export const account = new Account(client);

// Authentication functions
export const appwriteAuth = {
  // Create a new user account
  createAccount: async (email: string, password: string, name: string) => {
    try {
      const newAccount = await account.create(ID.unique(), email, password, name);
      return newAccount;
    } catch (error) {
      console.error('Error creating account:', error);
      throw error;
    }
  },

  // Sign in with email and password
  signIn: async (email: string, password: string) => {
    try {
      const session = await account.createEmailPasswordSession(email, password);
      return session;
    } catch (error) {
      console.error('Error signing in:', error);
      throw error;
    }
  },

  // Get current user
  getCurrentUser: async () => {
    try {
      const user = await account.get();
      return user;
    } catch (error) {
      console.error('Error getting current user:', error);
      throw error;
    }
  },

  // Sign out
  signOut: async () => {
    try {
      await account.deleteSession('current');
    } catch (error) {
      console.error('Error signing out:', error);
      throw error;
    }
  },

  // Delete all sessions
  signOutAll: async () => {
    try {
      await account.deleteSessions();
    } catch (error) {
      console.error('Error signing out from all devices:', error);
      throw error;
    }
  }
};

export { client };