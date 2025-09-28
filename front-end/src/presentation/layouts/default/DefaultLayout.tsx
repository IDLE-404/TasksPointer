import { useAuthHook } from "../../../data/hook/auth/AuthHook";
import Header from "../sections/default/header/Header";

const DefaultLayout = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuthHook();

  return (
    <>
      {isAuthenticated && <Header />}
      <main>
        {children}
      </main>
    </>
  );
};

export default DefaultLayout;
