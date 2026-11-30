import { use, useContext, useEffect } from "react";
import { User } from "../../Context/UserContext";
import { useNavigate } from "react-router";

// Authorization by token
export default function HiPage() {
  const { loading, user } = useContext(User);
  const navigate = useNavigate();
  console.log(user);
  console.log(loading);

  useEffect(() => {
    console.log(user);
    if (user === null && !loading) {
      // replace: true = => "localhost5073/profile" age nabashe => "localhost5073/cats/profile"
      navigate("/", { replace: true });
    }
  }, [loading]);

  return <>{!loading && <div>سلام {user.name}</div>}</>;
}
