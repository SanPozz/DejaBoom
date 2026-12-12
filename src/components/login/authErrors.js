const FIREBASE_ERRORS = {
  "auth/invalid-credential": "Email o contraseña incorrectos.",
  "auth/wrong-password": "Email o contraseña incorrectos.",
  "auth/user-not-found": "Email o contraseña incorrectos.",
  "auth/invalid-email": "Ese email no parece válido.",
  "auth/email-already-in-use": "Ya existe una cuenta con ese email.",
  "auth/weak-password": "La contraseña es demasiado débil.",
  "auth/too-many-requests": "Demasiados intentos. Espera unos minutos y vuelve a probar.",
  "auth/network-request-failed": "Sin conexión. Revisa tu internet e inténtalo de nuevo.",
  "auth/popup-closed-by-user": "Cerraste la ventana de Google antes de terminar.",
};

// Traduce errores de Firebase o backend a un mensaje para mostrar en el formulario
export const getAuthErrorMessage = (error) =>
  FIREBASE_ERRORS[error?.code] ?? error?.response?.data?.error ?? "Algo salió mal. Inténtalo de nuevo.";
