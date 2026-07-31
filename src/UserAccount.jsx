import { useEffect, useState } from "react";
import {BASE_URL} from "./api.js"

function UserAccount() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchUser = async () => {
    try {

      // user id stored after login
      const id = localStorage.getItem("userId");

      const res = await fetch(
        `${BASE_URL}/users/${id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("login")}`,
          },
        }
      );

      const data = await res.json();

      console.log(data);

      setUser(data);

    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="max-w-md mx-auto bg-white shadow rounded-2xl p-6 mt-10">

      <h1 className="text-2xl font-bold mb-4">
        User Account
      </h1>

      {user ? (
        <div className="space-y-3">

          <p>
            <strong>Email:</strong> {user.email}
          </p>

          

        </div>
      ) : (
        <p>User not found</p>
      )}

    </div>
  );
}

export default UserAccount;