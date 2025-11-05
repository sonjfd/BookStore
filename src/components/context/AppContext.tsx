import { fetchAccountAPI } from "@/services/api";
import { createContext, useContext, useEffect, useState } from "react";
import { PacmanLoader } from "react-spinners";

interface IAppContext {
  isAuthenticated: boolean;
  isAppLoading: boolean;
  setIsAppLoading: (v: boolean) => void;
  setUser: (v: IUser | null) => void;
  setIsAuthenticated: (v: boolean) => void;
  user: IUser | null;
  carts: ICart[];
  setCarts: (v: ICart[]) => void;
}

const CurrentAppContext = createContext<IAppContext | null>(null);
type TProps = {
  children: React.ReactNode;
};
export const AppProvider = (props: TProps) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [user, setUser] = useState<IUser | null>(null);
  const [isAppLoading, setIsAppLoading] = useState<boolean>(true);
  const [carts, setCarts] = useState<ICart[]>([]);

  useEffect(() => {
    const fetchAccount = async () => {
      const res = await fetchAccountAPI();
      const carts = localStorage.getItem("carts");
      if (res.data) {
        setUser(res.data.user);
        setIsAuthenticated(true);
        if (carts) {
          setCarts(JSON.parse(carts));
        }
      }
      setIsAppLoading(false);
    };
    fetchAccount();
  }, []);
  return isAppLoading == true ? (
    <PacmanLoader
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    />
  ) : (
    <CurrentAppContext.Provider
      value={{
        isAuthenticated,
        user,
        setIsAuthenticated,
        setUser,
        isAppLoading,
        setIsAppLoading,
        carts,
        setCarts,
      }}
    >
      {props.children}
    </CurrentAppContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useCurrentApp = () => {
  const currentAppContext = useContext(CurrentAppContext);
  if (!currentAppContext) {
    throw new Error(
      "useCurrentApp has to be use within  <CurrentAppContext.Provider>"
    );
  }
  return currentAppContext;
};
