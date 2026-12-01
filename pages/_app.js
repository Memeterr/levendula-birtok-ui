import "../styles/globals.css";
import { useRouter } from "next/router";
import AdminAuth from "../components/admin/AdminAuth";

const MyApp = ({ Component, pageProps }) => {
  const { pathname } = useRouter();
  const adminPath = "/18dab3c6-4e40-11ee-be56-0242ac120002";
  if (pathname === adminPath || pathname.startsWith(`${adminPath}/`)) {
    return (
      <AdminAuth>
        <Component {...pageProps} />
      </AdminAuth>
    );
  }
  return <Component {...pageProps} />;
};
export default MyApp;
