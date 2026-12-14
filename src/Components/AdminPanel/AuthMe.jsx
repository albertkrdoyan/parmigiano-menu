import { useEffect } from "react";

const API_URL = import.meta.env.VITE_API_URL;

const AuthMe = ({setIsMenuPage}) => {
  useEffect(()=>{
    setIsMenuPage(false);
  }, [])

  useEffect(() => {
    const _fetch = async () => {
      try {
        const res = await fetch(`${API_URL}/api-authme`, {
          method: "GET",
          credentials: "include",
        });

        if (!res.ok) {
          throw new Error(`Error: ${res.status}, ${res.statusText}`);
        }

        const data = await res.json();

        console.log(data);
      } catch (err) {
        console.log(`err:${err}`);
      } finally {
        console.log("fin");
      }
    };

    _fetch();
  }, []);

  return <div style={{ background: "red", scale: "5" }}>AUTH-ME</div>;
};

export default AuthMe;
