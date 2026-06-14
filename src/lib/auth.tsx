import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  collection,
  doc,
  getDocs,
  query,
  setDoc,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "./firebase";

export type StoredUser = {
  id: string;
  fullName: string;
  businessName: string;
  email: string;
  password: string;
  storeType: string;
  createdAt: string;
};

export type SessionUser = Omit<StoredUser, "password">;

type AuthContextType = {
  user: SessionUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (
    data: Omit<StoredUser, "id" | "createdAt">,
  ) => Promise<void>;
  logout: () => void;
  updateProfile: (updates: Partial<SessionUser>) => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);
const STORAGE_KEY = "shrinkguard:user";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setUser(JSON.parse(raw));
    } catch {}
    setLoading(false);
  }, []);

  const persist = (u: SessionUser | null) => {
    setUser(u);
    if (u) localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
    else localStorage.removeItem(STORAGE_KEY);
  };

  const register: AuthContextType["register"] = async (data) => {
    const usersRef = collection(db, "users");
    const existing = await getDocs(
      query(usersRef, where("email", "==", data.email.toLowerCase())),
    );
    if (!existing.empty) {
      throw new Error("An account with this email already exists.");
    }
    const id = crypto.randomUUID();
    const record: StoredUser = {
      id,
      ...data,
      email: data.email.toLowerCase(),
      createdAt: new Date().toISOString(),
    };
    await setDoc(doc(db, "users", id), record);
    const { password: _pw, ...session } = record;
    persist(session);
  };

  const login: AuthContextType["login"] = async (email, password) => {
    const usersRef = collection(db, "users");
    const snap = await getDocs(
      query(usersRef, where("email", "==", email.toLowerCase())),
    );
    if (snap.empty) throw new Error("Invalid email or password.");
    const match = snap.docs
      .map((d) => d.data() as StoredUser)
      .find((u) => u.password === password);
    if (!match) throw new Error("Invalid email or password.");
    const { password: _pw, ...session } = match;
    persist(session);
  };

  const logout = () => persist(null);

  const updateProfile: AuthContextType["updateProfile"] = async (updates) => {
    if (!user) return;
    const next = { ...user, ...updates };
    await updateDoc(doc(db, "users", user.id), updates);
    persist(next);
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, login, register, logout, updateProfile }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
