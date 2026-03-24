import { FirebaseError } from "firebase/app";

// Maps technical Firebase error codes to user-friendly strings.
export const getFriendlyErrorMessage = (error: unknown): string => {
  const defaultMsg = "An unexpected error occurred. Please try again.";

  if (error instanceof FirebaseError) {
    console.warn ("Firebase error: " + error);

    switch (error.code) {
      // Authentication Errors (aqui atrapa los errores mas comunes que te puede dar firebase y los cambia a mensajes mas amigables para el usuario))
      case "auth/invalid-email": return "The email address is not valid.";
      case "auth/invalid-credential": return "Incorrect email or password. Please try again.";
      case "auth/email-already-in-use": return "This email is already registered. Try signing in instead.";
      case "auth/weak-password": return "Your password is too weak. Please use at least 6 characters.";
      case "auth/network-request-failed": return "Network error. Please check your internet connection.";
      case "auth/too-many-requests": return "Too many attempts. Access to this account has been temporarily disabled.";
      case "auth/user-disabled": return "This account has been disabled. Please contact support.";
      
      // Firestore / Permission Errors
      case "permission-denied": return "You don't have permission to perform this action.";
      case "unavailable": return "The database is currently offline. Please try again later.";
      case "not-found": return "The requested information could not be found.";

      default:  return error.message?.replace("Firebase: ", "") || defaultMsg;
    }
  }

  // Handle generic JavaScript errors or strings
  if (typeof error === "string") { return error; }
  else if (error instanceof Error) { return error.message; }
  else { return defaultMsg; }
};