import { Outlet } from "react-router";
import { LanguageProvider } from "../context/LanguageContext";
import { AuthProvider } from "../context/AuthContext";
import { FavoritesProvider } from "../context/FavoritesContext";

export function ProvidersLayout() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <FavoritesProvider>
          <Outlet />
        </FavoritesProvider>
      </AuthProvider>
    </LanguageProvider>
  );
}
