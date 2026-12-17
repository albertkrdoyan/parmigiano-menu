import { useEffect, useState } from "react";
import { LoadingAnimation } from "../Animation/LoadingAnimation";
import "../../../Styles/AdminPanel/table.css";

const API_URL = import.meta.env.VITE_API_URL;

export const UsersPage = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [users, setUsers] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const getUsers = async () => {
      try {
        const response = await fetch(`${API_URL}/api/getusers`, {
          method: "POST",
          credentials: "include",
        });

        if (!response.ok) {
          throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();

        if (isMounted) {
          setUsers(data.users);
        }
      } catch (error) {
        console.error("Failed to fetch users:", error);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    getUsers();

    return () => {
      isMounted = false;
    };
  }, []);

  if (isLoading) {
    return <LoadingAnimation />;
  }

  return <Users users={users} />;
};

const Users = ({ users }) => {
  return (
    <>
      {users ? (
        <div className="users-table-container">
          <table className="users-table">
            <thead>
              <tr>
                {users.fields.map((field) => (
                  <th key={field.name}>{field.name}</th>
                ))}
              </tr>
            </thead>

            <tbody>
              {users.rows.map((row, rindex) => (
                <tr key={rindex}>
                  {users.fields.map((field) => (
                    <td key={field.name}>{row[field.name]}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <h1>NoDATA</h1>
      )}
    </>
  );
};
